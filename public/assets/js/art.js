/*!
 * VESPRA — Generative art library  (art.js)
 * Every illustration in the template is drawn in code as SVG, so the
 * package ships with zero stock images and zero licensing headaches.
 *
 * Usage:   <svg data-art="eclipse"></svg>
 * Options: data-seed="7"  data-kind="2"  data-phase=".3"  data-text="Aa"
 *          data-bg="#c8f542"  data-fg="#0E0F0C"  data-accent="#FF4F1F"
 * To use your own image instead, simply replace the <svg> with an <img>.
 */
(function (window) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var C = { ink: '#0E0F0C', ink2: '#191A16', paper: '#F5F6F0', mute: '#9A9E93', sun: '#c8f542', lime: '#FF4F1F', sea: '#2E3029', night: '#24261F' };
  var MONO = 'JetBrains Mono, DejaVu Sans Mono, monospace', SERIF = 'Lora, Georgia, serif', GROT = 'Inter Display, Inter, sans-serif';

  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, a, s) { var t = el('text', a, p); t.textContent = s; return t; }
  function rng(seed) { var s = (seed || 7) % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function grad(defs, id, stops, vertical) { var g = el('linearGradient', { id: id, x1: 0, y1: 0, x2: vertical === false ? 1 : 0, y2: vertical === false ? 0 : 1 }, defs); stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1] }, g); }); return 'url(#' + id + ')'; }
  var uid = 0; function id(p) { return p + (++uid); }

  var A = {};

  /* ---- Hero halftone eclipse --------------------------------------- */
  A.eclipse = { vb: [640, 640], draw: function (s) {
    var cx = 320, cy = 320, R = 250, st = 9.5, mx = 372, my = 286, mR = 232, i, x, y;
    for (i = 0; i < 7; i++) el('circle', { cx: cx, cy: cy, r: R + 18 + i * 14, fill: 'none', stroke: C.sun, 'stroke-opacity': (.5 - i * .065).toFixed(2), 'stroke-dasharray': i % 2 ? '2 6' : 'none', 'class': 'ring' }, s);
    var g = el('g', { 'class': 'dots' }, s);
    for (y = cy - R - 60; y <= cy + R + 60; y += st) for (x = cx - R - 60; x <= cx + R + 60; x += st) {
      var d = Math.hypot(x - cx, y - cy), dm = Math.hypot(x - mx, y - my), v = 0;
      if (d < R) { var nz = Math.sqrt(1 - (d / R) * (d / R)), nx = (x - cx) / R, ny = (y - cy) / R; v = Math.max(0, (-.55 * nx + .45 * ny + .7 * nz)) * 1.05; if (dm < mR) v = Math.max(0, (dm - mR + 26) / 26) * v * .9; }
      else { v = Math.max(0, 1 - (d - R) / 70) * .55; v *= .55 + .45 * Math.cos(Math.atan2(y - cy, x - cx) - 2.4); }
      if (v < .04) continue;
      el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: Math.min(st * .52, v * st * .55).toFixed(2), fill: d < R ? C.sun : C.paper, 'fill-opacity': d < R ? 1 : .75 }, g);
    }
    el('circle', { cx: mx, cy: my, r: mR - 24, fill: C.ink, 'class': 'moon' }, s);
    el('line', { x1: 90, y1: 120, x2: 40, y2: 70, stroke: C.paper }, s);
    txt(s, { x: 0, y: 58, 'font-family': MONO, 'font-size': 10, fill: C.paper, 'letter-spacing': 1.2 }, 'MAGNITUDE 0.97');
  } };

  A.observatory = { vb: [800, 640], draw: function (s, o) {
    var r = rng(o.seed), d = el('defs', {}, s), i;
    el('rect', { width: 800, height: 640, fill: grad(d, id('g'), [[0, C.night], [.55, '#FF4F1F'], [1, '#E8EADF']]) }, s);
    for (i = 0; i < 34; i++) el('ellipse', { cx: 400, cy: 470, rx: 30 + i * 26, ry: 6 + i * i * .55, fill: 'none', stroke: C.ink, 'stroke-opacity': .55, 'stroke-width': 1.2 }, s);
    el('circle', { cx: 400, cy: 300, r: 96, fill: '#E8EADF' }, s);
    el('circle', { cx: 430, cy: 286, r: 92, fill: C.night, 'fill-opacity': .9 }, s);
    el('rect', { y: 470, width: 800, height: 170, fill: C.ink, 'fill-opacity': .85 }, s);
    for (i = 0; i < 60; i++) el('circle', { cx: r() * 800, cy: r() * 260, r: r() * 1.4 + .3, fill: C.paper, 'fill-opacity': .8 }, s);
    txt(s, { x: 400, y: 580, 'text-anchor': 'middle', 'font-family': SERIF, 'font-style': 'italic', 'font-size': 64, fill: C.paper, 'letter-spacing': -2 }, o.text || 'look up, slowly');
  } };

  A.record = { vb: [560, 520], draw: function (s, o) {
    el('rect', { width: 560, height: 520, fill: o.bg || C.lime }, s);
    var g = el('g', { 'class': 'spin-slow', style: 'transform-origin:300px 280px' }, s);
    for (var i = 0; i < 46; i++) el('circle', { cx: 300, cy: 280, r: 40 + i * 5.2, fill: 'none', stroke: C.ink, 'stroke-width': i % 5 ? .8 : 2.4 }, g);
    el('circle', { cx: 300, cy: 280, r: 62, fill: C.sun }, g);
    el('rect', { x: 296, y: 222, width: 8, height: 20, fill: C.ink }, g);
    el('circle', { cx: 300, cy: 280, r: 6, fill: C.ink }, s);
    txt(s, { x: 24, y: 500, 'font-family': GROT, 'font-weight': 900, 'font-size': 120, fill: C.ink, 'letter-spacing': -4 }, o.text || 'SIDE A');
  } };

  A.specimen = { vb: [440, 480], draw: function (s, o) {
    el('rect', { width: 440, height: 480, fill: C.paper }, s);
    for (var i = 0; i < 12; i++) el('line', { x1: 0, x2: 440, y1: 40 + i * 40, y2: 40 + i * 40, stroke: C.ink, 'stroke-opacity': .12 }, s);
    txt(s, { x: 196, y: 320, 'text-anchor': 'middle', 'font-family': GROT, 'font-weight': 900, 'font-size': 280, fill: C.ink, 'letter-spacing': -16 }, o.text || 'Ag');
    txt(s, { x: 330, y: 190, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 170, fill: C.sun }, '&');
    txt(s, { x: 24, y: 450, 'font-family': MONO, 'font-size': 11, fill: C.ink, 'letter-spacing': 1 }, 'FOLIO GROTESK — 9 WEIGHTS — 612 GLYPHS');
  } };

  A.topo = { vb: [680, 600], draw: function (s, o) {
    var r = rng(o.seed || 3), L, x, y;
    el('rect', { width: 680, height: 600, fill: '#10120E' }, s);
    var peaks = [[220, 240, 1], [470, 360, .8], [360, 150, .6]];
    var f = function (x, y) { return peaks.reduce(function (a, p) { return a + p[2] * Math.exp(-((x - p[0]) * (x - p[0]) + (y - p[1]) * (y - p[1])) / 22000); }, 0) + .08 * Math.sin(x / 40) * Math.cos(y / 55); };
    for (L = 1; L < 18; L++) { var lv = L / 18 * 1.1, path = '';
      for (y = 0; y < 600; y += 6) for (x = 0; x < 680; x += 6) { var a = f(x, y) > lv, b = f(x + 6, y) > lv, c = f(x, y + 6) > lv; if (a !== b) path += 'M' + (x + 3) + ' ' + (y - 1) + 'l0 2'; if (a !== c) path += 'M' + (x - 1) + ' ' + (y + 3) + 'l2 0'; }
      el('path', { d: path, stroke: L % 4 === 0 ? C.lime : '#7A8F3A', 'stroke-width': L % 4 === 0 ? 2.2 : 1.4, 'stroke-linecap': 'round', 'stroke-opacity': L % 4 === 0 ? 1 : .7 }, s); }
    el('circle', { cx: 220, cy: 240, r: 7, fill: C.sun, 'class': 'float' }, s);
    el('line', { x1: 227, y1: 240, x2: 330, y2: 240, stroke: C.paper }, s);
    txt(s, { x: 336, y: 244, 'font-family': MONO, 'font-size': 12, fill: C.paper }, '+2.4°C · 2050');
    for (var i = 0; i < 34; i++) { var h = 20 + Math.abs(Math.sin(i * .45)) * 60 + r() * 20; el('rect', { x: 30 + i * 15, y: 580 - h, width: 9, height: h, fill: i > 26 ? C.sun : C.paper, 'fill-opacity': i > 26 ? 1 : .25 }, s); }
  } };

  A.poster = { vb: [300, 380], draw: function (s, o) {
    var bg = o.bg || C.paper;
    el('rect', { width: 300, height: 380, fill: bg }, s);
    el('circle', { cx: 150, cy: 170, r: 110, fill: C.sun }, s);
    el('circle', { cx: 190, cy: 140, r: 80, fill: C.ink }, s);
    for (var y = 200; y < 290; y += 10) el('rect', { x: 30, y: y, width: 240, height: (y - 195) / 12, fill: bg }, s);
    txt(s, { x: 20, y: 340, 'font-family': GROT, 'font-weight': 900, 'font-size': 46, fill: C.ink, 'letter-spacing': -3 }, o.text || 'Power,');
    txt(s, { x: 170, y: 340, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 40, fill: C.ink }, o.text2 || 'shared');
    txt(s, { x: 20, y: 40, 'font-family': MONO, 'font-size': 10, fill: C.ink, 'letter-spacing': 1.4 }, o.label || '03 — SECOND SUN');
  } };

  A.paperMoon = { vb: [230, 290], draw: function (s, o) {
    el('rect', { width: 230, height: 290, fill: '#1B1C18' }, s);
    el('circle', { cx: 115, cy: 120, r: 70, fill: C.paper }, s);
    el('circle', { cx: 145, cy: 105, r: 66, fill: '#1B1C18' }, s);
    txt(s, { x: 115, y: 250, 'text-anchor': 'middle', 'font-family': SERIF, 'font-style': 'italic', 'font-size': 34, fill: C.paper }, o.text || 'Paper Moon');
  } };

  A.reel = { vb: [300, 170], draw: function (s) {
    var d = el('defs', {}, s);
    el('rect', { width: 300, height: 170, fill: grad(d, id('r'), [[0, '#1E2508'], [1, C.sun]]) }, s);
    el('circle', { cx: 150, cy: 120, r: 70, fill: C.paper }, s);
    for (var y = 90; y < 170; y += 8) el('rect', { x: 0, y: y, width: 300, height: (y - 80) / 14, fill: C.sun }, s);
    el('rect', { y: 150, width: 300, height: 20, fill: C.ink, 'fill-opacity': .6 }, s);
  } };

  A.lowtide = { vb: [330, 420], draw: function (s, o) {
    el('rect', { width: 330, height: 420, fill: C.sea }, s);
    for (var y = 10; y < 420; y += 12) for (var x = 10; x < 330; x += 12) { var v = (Math.sin(x / 40 + y / 70) + Math.sin(y / 30)) * .25 + .5; el('circle', { cx: x, cy: y, r: (v * 5).toFixed(2), fill: C.paper }, s); }
    txt(s, { x: 20, y: 400, 'font-family': GROT, 'font-weight': 900, 'font-size': 64, fill: C.sun, 'letter-spacing': -4 }, o.text || 'LOWTIDE');
  } };

  A.secondSun = { vb: [380, 500], draw: function (s, o) {
    el('rect', { width: 380, height: 500, fill: C.sun }, s);
    el('circle', { cx: 190, cy: 200, r: 130, fill: C.ink }, s);
    el('circle', { cx: 250, cy: 300, r: 90, fill: C.paper }, s);
    for (var y = 230; y < 500; y += 14) el('rect', { x: 0, y: y, width: 380, height: 5, fill: C.sun }, s);
    txt(s, { x: 190, y: 470, 'text-anchor': 'middle', 'font-family': SERIF, 'font-style': 'italic', 'font-size': 52, fill: C.ink }, o.text || 'second sun');
  } };

  A.northbound = { vb: [560, 620], draw: function (s) {
    el('rect', { width: 560, height: 620, fill: C.paper }, s);
    el('rect', { x: 0, y: 400, width: 560, height: 220, fill: C.ink }, s);
    [[150, C.sun], [310, C.ink], [440, C.lime]].forEach(function (c, i) {
      var x = c[0];
      el('path', { d: 'M' + (x - 60) + ' 250 L' + (x + 60) + ' 250 L' + (x + 48) + ' 440 L' + (x - 48) + ' 440 Z', fill: c[1], stroke: C.ink, 'stroke-width': 2 }, s);
      el('rect', { x: x - 66, y: 232, width: 132, height: 22, rx: 6, fill: C.ink }, s);
      txt(s, { x: x, y: 360, 'text-anchor': 'middle', 'font-family': GROT, 'font-weight': 900, 'font-size': 38, fill: i === 1 ? C.paper : C.ink, 'letter-spacing': -2 }, 'N°' + (i + 1));
    });
    txt(s, { x: 30, y: 120, 'font-family': GROT, 'font-weight': 900, 'font-size': 110, fill: C.ink, 'letter-spacing': -7 }, 'North');
    txt(s, { x: 300, y: 190, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 96, fill: C.sun, 'letter-spacing': -4 }, 'bound');
    txt(s, { x: 30, y: 590, 'font-family': MONO, 'font-size': 12, fill: C.paper, 'letter-spacing': 1.5 }, 'SINGLE ORIGIN · ROASTED AT DAWN · EST. 2026');
  } };

  A.eyes = { vb: [400, 500], draw: function (s) {
    el('rect', { width: 400, height: 500, fill: C.ink2 }, s);
    for (var r = 0; r < 6; r++) for (var c = 0; c < 5; c++) {
      var x = 40 + c * 80, y = 50 + r * 80, a = (r * 5 + c) * .5;
      el('circle', { cx: x, cy: y, r: 30, fill: 'none', stroke: C.paper, 'stroke-opacity': .5 }, s);
      el('circle', { cx: x + Math.cos(a) * 14, cy: y + Math.sin(a) * 14, r: 12, fill: (r === 3 && c === 2) ? C.sun : C.paper, 'class': 'pupil', 'data-x': x, 'data-y': y }, s);
    }
  } };

  A.field = { vb: [330, 420], draw: function (s) {
    el('rect', { width: 330, height: 420, fill: C.lime }, s);
    for (var i = 0; i < 26; i++) { var d = 'M-10 ' + i * 17; for (var x = 0; x <= 340; x += 20) d += ' L' + x + ' ' + (i * 17 + Math.sin(x / 50 + i * .4) * 14 + (Math.hypot(x - 165, i * 17 - 210) < 110 ? -18 : 0)); el('path', { d: d, fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }, s); }
    el('circle', { cx: 165, cy: 210, r: 40, fill: C.ink }, s);
  } };

  A.phase = { vb: [140, 140], slice: false, draw: function (s, o) {
    var p = parseFloat(o.phase || 0), active = o.active === 'true', cp = id('cp');
    var d = el('defs', {}, s); el('circle', { cx: 70, cy: 70, r: 52 }, el('clipPath', { id: cp }, d));
    el('circle', { cx: 70, cy: 70, r: 66, fill: 'none', stroke: active ? C.lime : 'rgba(245,246,240,.3)', 'stroke-dasharray': active ? 'none' : '3 5' }, s);
    el('circle', { cx: 70, cy: 70, r: 52, fill: p === 0 ? C.ink2 : C.sun, stroke: 'rgba(245,246,240,.25)' }, s);
    if (p === .5) el('rect', { x: 18, y: 18, width: 52, height: 104, fill: C.ink, 'clip-path': 'url(#' + cp + ')' }, s);
    else if (p > 0 && p < 1) el('circle', { cx: 70 - 104 * (1 - p) * .5 - 4, cy: 70, r: 52, fill: C.ink, 'clip-path': 'url(#' + cp + ')' }, s);
    if (active) el('circle', { cx: 136, cy: 70, r: 5, fill: C.lime }, s);
  } };

  A.dither = { vb: [560, 482], draw: function (s) {
    el('rect', { width: 560, height: 482, fill: C.ink }, s);
    var B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], st = 7;
    for (var y = 0; y < 482; y += st) for (var x = 0; x < 560; x += st) {
      var d = Math.hypot(x - 280, y - 330), v = Math.max(0, 1 - d / 300); v = v * v * 1.3 + (y > 330 ? -.6 : 0);
      var th = (B[(y / st) % 4 | 0][(x / st) % 4 | 0] + .5) / 16; if (v > th) el('rect', { x: x, y: y, width: st - 1, height: st - 1, fill: d < 120 ? C.paper : C.sun }, s);
    }
    el('line', { x1: 0, y1: 330, x2: 560, y2: 330, stroke: C.paper, 'stroke-opacity': .5 }, s);
  } };

  A.planet = { vb: [330, 316], draw: function (s) {
    el('rect', { width: 330, height: 316, fill: C.ink2 }, s);
    var g = el('g', {}, s), i;
    for (i = -4; i <= 4; i++) el('ellipse', { cx: 165, cy: 140, rx: 100 * Math.cos(i * .33), ry: Math.max(1, 100 * Math.cos(i * .33) * .18), transform: 'translate(0 ' + i * 22 + ')', fill: 'none', stroke: C.paper, 'stroke-opacity': .55 }, g);
    for (i = 0; i < 7; i++) el('ellipse', { cx: 165, cy: 140, rx: Math.abs(100 * Math.cos(i * Math.PI / 7)), ry: 100, fill: 'none', stroke: C.paper, 'stroke-opacity': .4 }, g);
    var orb = el('g', { 'class': 'spin-slow', style: 'transform-origin:165px 140px' }, s);
    el('ellipse', { cx: 165, cy: 140, rx: 150, ry: 30, fill: 'none', stroke: C.lime, 'stroke-width': 2, transform: 'rotate(-18 165 140)' }, orb);
    el('circle', { cx: 290, cy: 110, r: 7, fill: C.sun }, orb);
  } };

  A.wave = { vb: [330, 316], draw: function (s, o) {
    el('rect', { width: 330, height: 316, fill: C.ink2 }, s);
    var r = rng(o.seed || 9);
    for (var i = 0; i < 46; i++) { var h = 10 + Math.abs(Math.sin(i * .35) * Math.cos(i * .13)) * 150 + r() * 20;
      el('rect', { x: 16 + i * 6.8, y: 140 - h / 2, width: 3.6, height: h, rx: 1.8, fill: i > 14 && i < 22 ? C.sun : C.lime, 'class': 'bar', style: 'transform-origin:' + (18 + i * 6.8) + 'px 140px;animation:wavebar ' + (0.6 + r() * .8).toFixed(2) + 's ease-in-out ' + (r()).toFixed(2) + 's infinite alternate' }, s); }
  } };

  A.clock = { vb: [440, 316], draw: function (s) {
    el('rect', { width: 440, height: 316, fill: C.paper }, s);
    var cx = 330, cy = 150, K = .86, i;
    for (i = 0; i < 60; i++) { var a = i / 60 * Math.PI * 2, r1 = (i % 5 ? 104 : 94) * K; el('line', { x1: cx + Math.cos(a) * r1, y1: cy + Math.sin(a) * r1, x2: cx + Math.cos(a) * 112 * K, y2: cy + Math.sin(a) * 112 * K, stroke: C.ink, 'stroke-width': i % 5 ? 1 : 2.5 }, s); }
    var h = el('line', { x1: cx, y1: cy, x2: cx, y2: cy - 50, stroke: C.ink, 'stroke-width': 6, 'stroke-linecap': 'round', 'class': 'h' }, s);
    var m = el('line', { x1: cx, y1: cy, x2: cx, y2: cy - 80, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round', 'class': 'm' }, s);
    var sc = el('line', { x1: cx, y1: cy + 14, x2: cx, y2: cy - 92, stroke: C.sun, 'stroke-width': 2, 'class': 's' }, s);
    el('circle', { cx: cx, cy: cy, r: 7, fill: C.sun }, s);
    var t = txt(s, { x: 24, y: 90, 'font-family': GROT, 'font-weight': 900, 'font-size': 66, fill: C.ink, 'letter-spacing': -5 }, '14:27');
    txt(s, { x: 26, y: 122, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 22, fill: C.sun }, 'golden hour soon');
    function tick() { var n = new Date(), H = n.getHours(), M = n.getMinutes(), S = n.getSeconds();
      h.setAttribute('transform', 'rotate(' + ((H % 12) * 30 + M * .5) + ' ' + cx + ' ' + cy + ')');
      m.setAttribute('transform', 'rotate(' + (M * 6 + S * .1) + ' ' + cx + ' ' + cy + ')');
      sc.setAttribute('transform', 'rotate(' + S * 6 + ' ' + cx + ' ' + cy + ')');
      t.textContent = ('0' + H).slice(-2) + ':' + ('0' + M).slice(-2); }
    tick(); setInterval(tick, 1000);
  } };

  A.rays = { vb: [1440, 620], ratio: 'xMidYMax slice', draw: function (s) {
    var cx = 720, cy = 700, d = el('defs', {}, s), g = el('radialGradient', { id: id('sg'), cx: .5, cy: 1, r: .6 }, d), i;
    el('stop', { offset: 0, 'stop-color': C.sun, 'stop-opacity': .55 }, g); el('stop', { offset: 1, 'stop-color': C.sun, 'stop-opacity': 0 }, g);
    el('rect', { width: 1440, height: 620, fill: 'url(#' + g.id + ')' }, s);
    var rays = el('g', { 'class': 'rays' }, s);
    for (i = 0; i <= 72; i++) { var a = Math.PI + i / 72 * Math.PI, r1 = 270, r2 = r1 + 90 + ((i % 3) ? 0 : 50) + ((i % 9) ? 0 : 70);
      el('line', { x1: cx + Math.cos(a) * r1, y1: cy + Math.sin(a) * r1, x2: cx + Math.cos(a) * r2, y2: cy + Math.sin(a) * r2, stroke: i % 9 ? C.paper : C.lime, 'stroke-opacity': i % 9 ? .28 : .9, 'stroke-width': i % 9 ? 1 : 2 }, rays); }
    var dome = el('g', { 'class': 'dome' }, s);
    for (i = 0; i < 12; i++) el('circle', { cx: cx, cy: cy, r: 250 - i * 20, fill: i % 2 ? C.ink : C.sun }, dome);
    el('circle', { cx: cx, cy: cy, r: 250, fill: 'none', stroke: C.paper, 'stroke-opacity': .5 }, s);
    [['06:00', Math.PI * 1.05], ['12:00', Math.PI * 1.5], ['18:00', Math.PI * 1.95]].forEach(function (t) { txt(s, { x: cx + Math.cos(t[1]) * 292, y: cy + Math.sin(t[1]) * 292, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 11, fill: C.paper, 'letter-spacing': 1.5 }, t[0]); });
    el('circle', { cx: cx + Math.cos(Math.PI * 1.72) * 270, cy: cy + Math.sin(Math.PI * 1.72) * 270, r: 9, fill: C.lime, 'class': 'float' }, s);
    el('line', { x1: 0, y1: 619, x2: 1440, y2: 619, stroke: C.paper, 'stroke-opacity': .3 }, s);
  } };

  A.timeline = { vb: [380, 220], draw: function (s) {
    el('rect', { width: 380, height: 220, fill: C.ink }, s);
    for (var i = 0; i < 8; i++) el('rect', { x: 20 + i * 46, y: 40 + Math.sin(i) * 20, width: 34, height: 140 - Math.sin(i) * 20, rx: 17, fill: i === 5 ? C.sun : C.paper, 'fill-opacity': i === 5 ? 1 : .15 + i * .08 }, s);
    el('path', { d: 'M10 170 C 100 60, 200 200, 370 50', stroke: C.lime, 'stroke-width': 3, fill: 'none' }, s);
    el('circle', { cx: 272, cy: 110, r: 8, fill: C.lime }, s);
    txt(s, { x: 20, y: 24, 'font-family': MONO, 'font-size': 10, fill: C.paper, 'letter-spacing': 1.2 }, 'SCROLL TIMELINE · 60 FPS');
  } };

  /* ---- Browser chrome shared by mockups ------------------------- */
  function chrome(s, url, dark) {
    el('rect', { width: 1600, height: 46, fill: dark ? '#24261F' : '#E8EADF' }, s);
    ['#ff5f57', '#febc2e', '#28c840'].forEach(function (c, i) { el('circle', { cx: 26 + i * 22, cy: 23, r: 6.5, fill: c }, s); });
    el('rect', { x: 520, y: 11, width: 560, height: 24, rx: 12, fill: dark ? '#2A2C25' : '#F5F6F0' }, s);
    txt(s, { x: 800, y: 27.5, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 11.5, fill: dark ? '#9A9E93' : '#8E9288' }, url);
  }

  /* ---- BEFORE: a dated, generic corporate website ----------------- */
  /* ---- Website mockup used by the comparison slider ---------------
     One shared layout drawn in three looks so both sides line up:
     data-art="siteWire" · "siteFinal" · "siteNight"                    */
  function siteMock(s, theme) {
    var W = 1360, H = 760, wire = theme === 'wire', night = theme === 'night';
    var bg = wire ? '#121310' : night ? C.ink : C.paper, fg = wire ? 'rgba(245,246,240,.55)' : night ? C.paper : C.ink;
    var d = el('defs', {}, s), i;
    el('rect', { width: W, height: H, fill: bg }, s);
    if (wire) {
      var gp = el('pattern', { id: id('gp'), width: 40, height: 40, patternUnits: 'userSpaceOnUse' }, d);
      el('path', { d: 'M40 0H0V40', fill: 'none', stroke: 'rgba(120,160,255,.10)' }, gp);
      el('rect', { width: W, height: H, fill: 'url(#' + gp.id + ')' }, s);
      for (i = 0; i < 12; i++) el('rect', { x: 80 + i * 103.3, y: 64, width: 83, height: H - 64, fill: 'rgba(200,245,66,.035)' }, s);
    }
    if (night) { var r = rng(21); for (i = 0; i < 90; i++) el('circle', { cx: r() * W, cy: 60 + r() * 440, r: r() * 1.4 + .3, fill: C.paper, 'fill-opacity': .7 }, s); }
    // browser chrome
    el('rect', { width: W, height: 44, fill: wire ? 'none' : night ? C.ink2 : C.ink, stroke: wire ? fg : 'none', 'stroke-dasharray': wire ? '6 6' : 'none' }, s);
    [0, 1, 2].forEach(function (k) { el('circle', { cx: 26 + k * 20, cy: 22, r: 6, fill: wire ? 'none' : [C.sun, C.lime, C.mute][k], stroke: wire ? fg : 'none' }, s); });
    el('rect', { x: 520, y: 11, width: 320, height: 22, rx: 11, fill: wire ? 'none' : 'rgba(245,246,240,.08)', stroke: wire ? fg : 'none', 'stroke-dasharray': wire ? '4 4' : 'none' }, s);
    txt(s, { x: 680, y: 27, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 12, fill: wire ? fg : C.paper, 'letter-spacing': 1 }, 'secondsun.coop');
    // headline
    var h1 = { x: 80, 'font-family': GROT, 'font-weight': 900, 'font-size': 150, 'letter-spacing': -10 };
    var h2 = { x: 84, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 132, 'letter-spacing': -5 };
    if (wire) { h1.fill = 'none'; h1.stroke = fg; h1['stroke-width'] = 1.2; h2.fill = 'none'; h2.stroke = fg; h2['stroke-width'] = 1.2; }
    else { h1.fill = fg; h2.fill = night ? C.lime : C.ink; }
    h1.y = 285; txt(s, h1, 'Power,'); h2.y = 405; txt(s, h2, night ? 'stored.' : 'shared.');
    // copy + CTA
    for (i = 0; i < 2; i++) el('rect', { x: 84, y: 448 + i * 24, width: i ? 300 : 420, height: 10, rx: 5, fill: wire ? 'rgba(245,246,240,.18)' : night ? 'rgba(245,246,240,.35)' : 'rgba(14,15,12,.3)' }, s);
    el('rect', { x: 84, y: 516, width: 230, height: 58, rx: 29, fill: wire ? 'none' : night ? C.lime : C.ink, stroke: wire ? C.lime : 'none', 'stroke-dasharray': wire ? '6 5' : 'none' }, s);
    txt(s, { x: 199, y: 551, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 14, fill: wire ? C.lime : night ? C.ink : C.paper, 'letter-spacing': 1.4 }, wire ? 'CTA · 58PX' : 'JOIN THE CO-OP →');
    // hero art
    var cx = 1010, cy = 330, R = 220;
    if (wire) {
      el('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: fg, 'stroke-dasharray': '8 8' }, s);
      el('line', { x1: cx - R, y1: cy - R, x2: cx + R, y2: cy + R, stroke: 'rgba(245,246,240,.25)' }, s);
      el('line', { x1: cx + R, y1: cy - R, x2: cx - R, y2: cy + R, stroke: 'rgba(245,246,240,.25)' }, s);
      el('rect', { x: cx - R, y: cy - R, width: R * 2, height: R * 2, fill: 'none', stroke: 'rgba(245,246,240,.25)' }, s);
      txt(s, { x: cx, y: cy + 5, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 13, fill: C.lime, 'letter-spacing': 1.4 }, 'HERO ART · 440 × 440');
    } else if (night) {
      el('circle', { cx: cx, cy: cy, r: R, fill: C.paper }, s);
      el('circle', { cx: cx + 70, cy: cy - 50, r: R - 6, fill: C.ink }, s);
      for (var y2 = cy + 40; y2 < cy + R; y2 += 16) el('rect', { x: cx - R, y: y2, width: R * 2, height: (y2 - cy - 30) / 22, fill: C.ink }, s);
    } else {
      el('circle', { cx: cx, cy: cy, r: R, fill: C.sun }, s);
      el('circle', { cx: cx + 70, cy: cy - 44, r: 150, fill: C.ink }, s);
      for (var y = cy + 40; y < cy + R; y += 16) el('rect', { x: cx - R, y: y, width: R * 2, height: (y - cy - 30) / 22, fill: bg }, s);
    }
    // nav
    if (wire) { el('rect', { x: 80, y: 78, width: 150, height: 24, fill: 'none', stroke: fg, 'stroke-dasharray': '5 5' }, s); for (i = 0; i < 4; i++) el('rect', { x: 860 + i * 110, y: 84, width: 80, height: 12, fill: 'rgba(245,246,240,.18)' }, s); }
    else {
      el('circle', { cx: 92, cy: 90, r: 11, fill: C.sun }, s); el('circle', { cx: 97, cy: 86, r: 9, fill: bg }, s);
      txt(s, { x: 112, y: 96, 'font-family': MONO, 'font-weight': 700, 'font-size': 15, fill: fg, 'letter-spacing': 1.5 }, 'SECOND SUN');
      ['Members', 'Energy', 'Stories', 'Join ↗'].forEach(function (t, k) { txt(s, { x: 860 + k * 110, y: 96, 'font-family': MONO, 'font-size': 13, fill: k === 3 ? C.sun : fg, 'letter-spacing': 1 }, t.toUpperCase()); });
    }
    // stat cards
    var stats = night ? [['82 MWh', 'stored tonight'], ['4,812', 'homes asleep'], ['0', 'grams of smoke']] : [['4,812', 'homes powered'], ['31 MW', 'from the sun'], ['1', 'shared sky']];
    stats.forEach(function (st, k) {
      var x = 80 + k * 410, y0 = 618;
      el('rect', { x: x, y: y0, width: 380, height: 96, rx: 14, fill: wire ? 'none' : night ? C.ink2 : C.ink, stroke: wire ? fg : night ? 'rgba(245,246,240,.14)' : 'none', 'stroke-dasharray': wire ? '6 6' : 'none' }, s);
      if (wire) { el('rect', { x: x + 24, y: y0 + 26, width: 150, height: 22, fill: 'rgba(245,246,240,.2)' }, s); el('rect', { x: x + 24, y: y0 + 60, width: 110, height: 10, fill: 'rgba(245,246,240,.12)' }, s); }
      else { txt(s, { x: x + 24, y: y0 + 54, 'font-family': GROT, 'font-weight': 900, 'font-size': 38, fill: k === 1 ? C.sun : C.paper, 'letter-spacing': -2 }, st[0]); txt(s, { x: x + 24, y: y0 + 78, 'font-family': MONO, 'font-size': 11, fill: C.mute, 'letter-spacing': 1.2 }, st[1].toUpperCase()); }
    });
    if (wire) {
      // annotations + measurement lines
      var A1 = [[80, 140, 'H1 · 150 / 0.84 · −7% TRACKING'], [84, 432, 'BODY · 18 / 1.5'], [80, 604, 'STATS · 3 × 380 · GUTTER 30']];
      A1.forEach(function (a) { txt(s, { x: a[0], y: a[1], 'font-family': MONO, 'font-size': 12, fill: C.lime, 'letter-spacing': 1.2 }, a[2]); });
      el('line', { x1: 80, y1: 160, x2: 470, y2: 160, stroke: C.sun }, s);
      el('line', { x1: 80, y1: 154, x2: 80, y2: 166, stroke: C.sun }, s); el('line', { x1: 470, y1: 154, x2: 470, y2: 166, stroke: C.sun }, s);
      txt(s, { x: 275, y: 180, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 11, fill: C.sun }, '470');
      el('line', { x1: cx + R + 30, y1: cy - R, x2: cx + R + 30, y2: cy + R, stroke: C.sun }, s);
      txt(s, { x: cx + R + 44, y: cy, 'font-family': MONO, 'font-size': 11, fill: C.sun, transform: 'rotate(90 ' + (cx + R + 44) + ' ' + cy + ')' }, '440');
      txt(s, { x: W - 24, y: H - 18, 'text-anchor': 'end', 'font-family': MONO, 'font-size': 11, fill: 'rgba(245,246,240,.4)', 'letter-spacing': 1.2 }, 'WIREFRAME V3 · 12-COL GRID · 8PX BASELINE');
    }
  }
  A.siteWire = { vb: [1360, 760], draw: function (s) { siteMock(s, 'wire'); } };
  A.siteFinal = { vb: [1360, 760], draw: function (s) { siteMock(s, 'final'); } };
  A.siteNight = { vb: [1360, 760], draw: function (s) { siteMock(s, 'night'); } };
  A.after = A.siteFinal; A.before = A.siteWire; // backwards compatibility
  A.afterMobile = { vb: [390, 844], ratio: 'xMidYMin slice', draw: function (s) {
    var cp = id('am');
    el('rect', { width: 390, height: 844, fill: C.paper }, s);
    txt(s, { x: 24, y: 62, 'font-family': MONO, 'font-weight': 700, 'font-size': 13, fill: C.ink, 'letter-spacing': 1.3 }, 'SECOND SUN');
    el('rect', { x: 300, y: 40, width: 66, height: 32, rx: 16, fill: C.ink }, s);
    txt(s, { x: 333, y: 61, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 10, fill: C.paper }, 'JOIN');
    var d = el('defs', {}, s); el('circle', { cx: 230, cy: 250, r: 150 }, el('clipPath', { id: cp }, d));
    var g = el('g', { 'clip-path': 'url(#' + cp + ')' }, s);
    el('rect', { x: 70, y: 90, width: 320, height: 320, fill: C.sun }, g);
    el('circle', { cx: 278, cy: 220, r: 118, fill: C.ink }, g);
    for (var y = 300; y < 410; y += 13) el('rect', { x: 70, y: y, width: 320, height: (y - 292) / 16 + 1.5, fill: C.paper }, g);
    txt(s, { x: 20, y: 520, 'font-family': GROT, 'font-weight': 900, 'font-size': 96, fill: C.ink, 'letter-spacing': -6 }, 'Power,');
    txt(s, { x: 24, y: 600, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 84, fill: C.ink, 'letter-spacing': -3 }, 'shared.');
    el('rect', { x: 24, y: 640, width: 162, height: 104, rx: 14, fill: C.ink }, s);
    txt(s, { x: 40, y: 690, 'font-family': GROT, 'font-weight': 800, 'font-size': 34, fill: C.paper, 'letter-spacing': -2 }, '4,812');
    txt(s, { x: 40, y: 718, 'font-family': MONO, 'font-size': 9, fill: C.mute, 'letter-spacing': 1 }, 'HOMES POWERED');
    el('rect', { x: 204, y: 640, width: 162, height: 104, rx: 14, fill: C.lime }, s);
    txt(s, { x: 220, y: 690, 'font-family': GROT, 'font-weight': 800, 'font-size': 34, fill: C.ink, 'letter-spacing': -2 }, '31 MW');
    txt(s, { x: 220, y: 718, 'font-family': MONO, 'font-size': 9, fill: C.ink, 'letter-spacing': 1 }, 'LIVE RIGHT NOW');
    el('rect', { x: 24, y: 764, width: 342, height: 56, rx: 28, fill: C.sun }, s);
    txt(s, { x: 195, y: 798, 'text-anchor': 'middle', 'font-family': GROT, 'font-weight': 700, 'font-size': 17, fill: C.ink }, 'Become a member  →');
  } };


  /* ---- Halftone bust (placeholder portrait for personal demos) ------- */
  A.bust = { vb: [600, 750], draw: function (s, o) {
    var bg = o.bg || C.ink, st = 8.5, x, y, d = el('defs', {}, s);
    el('rect', { width: 600, height: 750, fill: bg }, s);
    var halo = el('g', { 'class': 'halo' }, s);
    el('circle', { cx: 360, cy: 230, r: 200, fill: o.accent || C.sun }, halo);
    for (var i = 0; i < 7; i++) el('rect', { x: 150, y: 330 + i * 18, width: 420, height: 3 + i * 1.6, fill: bg }, halo);
    for (i = 0; i < 4; i++) el('circle', { cx: 360, cy: 230, r: 222 + i * 16, fill: 'none', stroke: o.accent || C.sun, 'stroke-opacity': (.5 - i * .1).toFixed(2), 'stroke-dasharray': i % 2 ? '2 7' : 'none' }, halo);
    var L = [-.55, -.5, .67], gd = el('g', { 'class': 'dots' }, s);
    function shade(x, y) {
      var hx = (x - 300) / 128, hy = (y - 285) / 162;
      if (hx * hx + hy * hy < 1) { var nz = Math.sqrt(1 - hx * hx - hy * hy); return [Math.max(0, hx * L[0] + hy * L[1] + nz * L[2]), hx]; }
      if (Math.abs(x - 300) < 58 && y > 400 && y < 540) return [Math.max(0, .35 - (x - 242) / 260 - (y < 470 ? .25 : 0)), (x - 300) / 58];
      var sx = (x - 300) / 285, sy = (y - 790) / 270;
      if (y > 505 && sx * sx + sy * sy < 1) { var nz2 = Math.sqrt(Math.max(0, 1 - sx * sx - sy * sy)); return [Math.max(0, sx * L[0] + sy * L[1] + nz2 * L[2]) * .9, sx]; }
      return null;
    }
    for (y = 90; y < 750; y += st) for (x = 10; x < 590; x += st) {
      var v = shade(x, y); if (!v) continue;
      var lit = v[0];
      if (lit > .06) el('circle', { cx: x, cy: y, r: Math.min(st * .52, lit * st * .6).toFixed(2), fill: o.fg || C.paper }, gd);
    }
  } };

  A.portrait = { vb: [260, 340], draw: function (s, o) {
    var k = parseInt(o.kind || 0, 10), bg = o.bg || [C.sun, C.ink2, C.lime, C.ink2, C.paper, C.sea][k % 6], a = o.fg || [C.ink, C.paper, C.ink, C.sun, C.ink, C.paper][k % 6], b = o.accent || [C.ink, C.paper, C.sun, C.lime, C.sun, C.sun][k % 6], r = rng(o.seed || k + 2);
    el('rect', { width: 260, height: 340, fill: bg }, s);
    if (k % 6 === 0) { el('circle', { cx: 130, cy: 150, r: 70, fill: a }, s); el('path', { d: 'M20 340 C 30 240, 230 240, 240 340 Z', fill: b }, s); el('circle', { cx: 150, cy: 140, r: 66, fill: bg, 'fill-opacity': .35 }, s); }
    if (k % 6 === 1) { for (var i = 0; i < 14; i++) el('rect', { x: 0, y: i * 24, width: 260, height: 12, fill: a, 'fill-opacity': .12 + i * .05 }, s); el('circle', { cx: 130, cy: 160, r: 72, fill: b }, s); el('rect', { x: 58, y: 240, width: 144, height: 100, rx: 60, fill: b }, s); }
    if (k % 6 === 2) { el('circle', { cx: 130, cy: 170, r: 110, fill: a }, s); el('circle', { cx: 130, cy: 150, r: 58, fill: b }, s); el('path', { d: 'M40 340 C 50 250, 210 250, 220 340 Z', fill: b }, s); }
    if (k % 6 === 3) { for (var y = 10; y < 340; y += 10) for (var x = 10; x < 260; x += 10) { var d = Math.hypot(x - 130, y - 150); if (d < 70 || (y > 240 && Math.abs(x - 130) < 100)) el('circle', { cx: x, cy: y, r: 3.4, fill: a }, s); } el('circle', { cx: 200, cy: 70, r: 16, fill: b }, s); }
    if (k % 6 === 4) { el('rect', { x: 30, y: 30, width: 200, height: 280, rx: 100, fill: 'none', stroke: a, 'stroke-width': 2 }, s); el('circle', { cx: 130, cy: 140, r: 60, fill: b }, s); el('circle', { cx: 150, cy: 128, r: 50, fill: bg }, s); el('rect', { x: 70, y: 230, width: 120, height: 110, rx: 50, fill: a }, s); }
    if (k % 6 === 5) { for (var j = 0; j < 30; j++) el('circle', { cx: r() * 260, cy: r() * 180, r: r() * 1.5 + .4, fill: C.paper }, s); el('circle', { cx: 130, cy: 150, r: 64, fill: a }, s); el('path', { d: 'M30 340 C 40 250, 220 250, 230 340 Z', fill: b }, s); el('circle', { cx: 160, cy: 135, r: 56, fill: bg }, s); }
  } };

  A.dusk = { vb: [560, 700], draw: function (s, o) {
    var r = rng(o.seed || 4), d = el('defs', {}, s), i;
    el('rect', { width: 560, height: 700, fill: grad(d, id('d'), [[0, C.ink], [.45, '#2C3A0E'], [.7, C.sun], [1, C.paper]]) }, s);
    el('circle', { cx: 280, cy: 440, r: 120, fill: C.paper, 'class': 'sunrise' }, s);
    for (i = 0; i < 6; i++) { var p = 'M0 ' + (470 + i * 42); for (var x = 0; x <= 560; x += 40) p += ' L' + x + ' ' + (470 + i * 42 - Math.abs(Math.sin(x / 90 + i)) * (60 - i * 8)); p += ' L560 700 L0 700Z'; el('path', { d: p, fill: i % 2 ? C.ink : C.ink2, 'fill-opacity': .6 + i * .08 }, s); }
    for (i = 0; i < 70; i++) el('circle', { cx: r() * 560, cy: r() * 280, r: r() * 1.4 + .3, fill: C.paper, 'fill-opacity': .7 }, s);
    el('circle', { cx: 420, cy: 120, r: 22, fill: C.lime }, s); el('circle', { cx: 430, cy: 114, r: 20, fill: C.ink }, s);
  } };

  A.vinyl = { vb: [340, 340], slice: false, draw: function (s) {
    var disc = el('g', { 'class': 'disc' }, s);
    el('circle', { cx: 170, cy: 170, r: 168, fill: C.ink }, disc);
    for (var i = 0; i < 30; i++) el('circle', { cx: 170, cy: 170, r: 70 + i * 3.2, fill: 'none', stroke: C.paper, 'stroke-opacity': i % 6 ? .06 : .18 }, disc);
    el('path', { d: 'M170 170 L330 120 A168 168 0 0 1 335 200 Z', fill: C.paper, 'fill-opacity': .08 }, s);
    el('circle', { cx: 170, cy: 170, r: 62, fill: C.sun }, disc); el('circle', { cx: 190, cy: 160, r: 44, fill: C.ink }, disc);
    el('circle', { cx: 170, cy: 170, r: 5, fill: C.paper }, disc);
    txt(disc, { x: 170, y: 218, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 8, fill: C.ink, 'letter-spacing': 1.5 }, 'SIDE A · 33⅓');
    el('line', { x1: 330, y1: 20, x2: 255, y2: 140, stroke: C.mute, 'stroke-width': 6, 'stroke-linecap': 'round' }, s);
    el('circle', { cx: 330, cy: 20, r: 12, fill: C.mute }, s);
    el('rect', { x: 244, y: 134, width: 20, height: 14, rx: 3, fill: C.paper, transform: 'rotate(-30 254 141)' }, s);
  } };

  A.moodboard = { vb: [230, 270], draw: function (s) {
    el('rect', { width: 230, height: 270, fill: C.ink2 }, s);
    [[C.sun, 20, 20, 90, 110], [C.lime, 120, 30, 90, 70], [C.paper, 120, 110, 90, 140], [C.mute, 20, 140, 90, 110]].forEach(function (b) { el('rect', { x: b[1], y: b[2], width: b[3], height: b[4], fill: b[0] }, s); });
    txt(s, { x: 30, y: 90, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 40, fill: C.ink }, 'Aa');
  } };
  A.typecrit = { vb: [250, 210], draw: function (s) {
    el('rect', { width: 250, height: 210, fill: C.paper }, s);
    txt(s, { x: 125, y: 140, 'text-anchor': 'middle', 'font-family': GROT, 'font-weight': 900, 'font-size': 130, fill: C.ink, 'letter-spacing': -8 }, 'Rg');
    el('circle', { cx: 180, cy: 60, r: 26, fill: 'none', stroke: C.sun, 'stroke-width': 3 }, s); el('line', { x1: 200, y1: 76, x2: 230, y2: 110, stroke: C.sun, 'stroke-width': 3 }, s);
  } };
  A.launch = { vb: [240, 290], draw: function (s, o) {
    var r = rng(o.seed || 5); el('rect', { width: 240, height: 290, fill: C.ink }, s);
    for (var i = 0; i < 40; i++) el('circle', { cx: r() * 240, cy: r() * 200, r: r() * 14 + 3, fill: [C.sun, C.lime, C.paper][i % 3], 'fill-opacity': .25 + r() * .6 }, s);
    el('rect', { x: 0, y: 210, width: 240, height: 80, fill: C.ink2 }, s);
    txt(s, { x: 120, y: 260, 'text-anchor': 'middle', 'font-family': GROT, 'font-weight': 900, 'font-size': 34, fill: C.sun, 'letter-spacing': -2 }, 'LIVE ✺');
  } };
  A.trip = { vb: [270, 200], draw: function (s) {
    el('rect', { width: 270, height: 200, fill: C.sea }, s);
    el('circle', { cx: 135, cy: 90, r: 52, fill: C.paper }, s); el('circle', { cx: 135, cy: 90, r: 50, fill: C.ink }, s);
    for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2; el('line', { x1: 135 + Math.cos(a) * 56, y1: 90 + Math.sin(a) * 56, x2: 135 + Math.cos(a) * 76, y2: 90 + Math.sin(a) * 76, stroke: C.paper, 'stroke-opacity': .6 }, s); }
    el('path', { d: 'M0 200 L60 150 L110 175 L170 130 L230 165 L270 145 L270 200Z', fill: C.ink }, s);
  } };
  A.plant = { vb: [200, 200], draw: function (s) {
    el('rect', { width: 200, height: 200, fill: C.lime }, s);
    el('rect', { x: 70, y: 120, width: 60, height: 60, rx: 6, fill: C.sun }, s);
    [[-40, 60], [0, 40], [40, 60], [-20, 80], [20, 85]].forEach(function (l) { el('ellipse', { cx: 100 + l[0] * .6, cy: 120 - l[1] / 2, rx: 12, ry: l[1] / 2, fill: C.ink, transform: 'rotate(' + l[0] / 2 + ' 100 120)' }, s); });
  } };

  /* ---- Thumbnails & covers --------------------------------------- */
  A.rings = { vb: [200, 200], draw: function (s, o) { el('rect', { width: 200, height: 200, fill: C.ink }, s); for (var i = 0; i < 12; i++) el('circle', { cx: 100, cy: 100, r: 96 - i * 8, fill: 'none', stroke: o.fg || C.lime, 'stroke-width': 4 }, s); } };
  A.conic = { vb: [200, 200], draw: function (s) { var g = el('g', {}, s); for (var i = 0; i < 36; i++) { var a = i / 36 * Math.PI * 2, b = (i + 1) / 36 * Math.PI * 2; el('path', { d: 'M100 100 L' + (100 + Math.cos(a) * 150) + ' ' + (100 + Math.sin(a) * 150) + ' L' + (100 + Math.cos(b) * 150) + ' ' + (100 + Math.sin(b) * 150) + 'Z', fill: i < 12 ? C.sun : i < 24 ? C.paper : C.ink, 'fill-opacity': .25 + (i % 12) / 16 }, g); } } };
  A.orb = { vb: [200, 200], draw: function (s) { el('rect', { width: 200, height: 200, fill: C.ink }, s); el('circle', { cx: 100, cy: 100, r: 70, fill: C.sun }, s); el('circle', { cx: 80, cy: 82, r: 38, fill: C.paper }, s); } };

  A.bands = { vb: [800, 600], draw: function (s, o) {
    var bg = o.bg || C.ink; el('rect', { width: 800, height: 600, fill: bg }, s);
    el('circle', { cx: 400, cy: 360, r: 210, fill: o.fg || C.sun }, s);
    for (var y = 300; y < 600; y += 22) el('rect', { x: 0, y: y, width: 800, height: (y - 290) / 18, fill: bg }, s);
    el('line', { x1: 0, y1: 470, x2: 800, y2: 470, stroke: C.paper, 'stroke-opacity': .3 }, s);
  } };
  A.orbit = { vb: [800, 600], draw: function (s, o) {
    var r = rng(o.seed || 8); el('rect', { width: 800, height: 600, fill: o.bg || C.ink2 }, s);
    for (var i = 0; i < 80; i++) el('circle', { cx: r() * 800, cy: r() * 600, r: r() * 1.3 + .3, fill: C.paper, 'fill-opacity': .6 }, s);
    for (i = 1; i < 6; i++) el('ellipse', { cx: 400, cy: 300, rx: i * 70, ry: i * 26, fill: 'none', stroke: C.paper, 'stroke-opacity': .25, transform: 'rotate(-14 400 300)' }, s);
    el('circle', { cx: 400, cy: 300, r: 44, fill: C.sun }, s);
    var g = el('g', { 'class': 'spin-slow', style: 'transform-origin:400px 300px' }, s);
    el('circle', { cx: 400 + 210, cy: 300 - 50, r: 14, fill: C.lime }, g); el('circle', { cx: 400 - 140, cy: 300 + 40, r: 9, fill: C.paper }, g);
  } };
  A.letter = { vb: [800, 600], draw: function (s, o) {
    el('rect', { width: 800, height: 600, fill: o.bg || C.paper }, s);
    for (var i = 0; i < 14; i++) el('line', { x1: 0, x2: 800, y1: 40 + i * 42, y2: 40 + i * 42, stroke: C.ink, 'stroke-opacity': .1 }, s);
    txt(s, { x: 400, y: 440, 'text-anchor': 'middle', 'font-family': o.serif ? SERIF : GROT, 'font-style': o.serif ? 'italic' : 'normal', 'font-weight': o.serif ? 400 : 900, 'font-size': 420, fill: o.fg || C.ink, 'letter-spacing': -20 }, o.text || 'Aa');
    el('circle', { cx: 640, cy: 140, r: 46, fill: C.sun }, s);
  } };
  A.mesh = { vb: [800, 600], draw: function (s, o) {
    el('rect', { width: 800, height: 600, fill: o.bg || C.ink }, s);
    for (var y = 0; y < 600; y += 16) for (var x = 0; x < 800; x += 16) { var v = Math.sin(x / 70 + Math.cos(y / 90) * 2) * .5 + .5; v *= Math.max(0, 1 - Math.hypot(x - 400, y - 300) / 520); if (v > .08) el('circle', { cx: x, cy: y, r: (v * 7).toFixed(2), fill: v > .55 ? C.sun : C.paper, 'fill-opacity': .9 }, s); }
  } };
  A.grid = { vb: [800, 600], draw: function (s, o) {
    el('rect', { width: 800, height: 600, fill: o.bg || C.lime }, s);
    for (var r = 0; r < 6; r++) for (var c = 0; c < 8; c++) { var x = 50 + c * 100, y = 50 + r * 100, t = (r + c) % 4; if (t === 0) el('circle', { cx: x, cy: y, r: 36, fill: C.ink }, s); else if (t === 1) el('rect', { x: x - 34, y: y - 34, width: 68, height: 68, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, s); else if (t === 2) el('path', { d: 'M' + (x - 36) + ' ' + (y + 36) + ' A36 36 0 0 1 ' + (x + 36) + ' ' + (y + 36) + 'Z', fill: C.sun }, s); else el('circle', { cx: x, cy: y, r: 8, fill: C.ink }, s); }
  } };
  A.skyline = { vb: [400, 300], draw: function (s, o) {
    var v = o.kind || 'london', r = rng(o.seed || 11), d = el('defs', {}, s), i;
    var sky = { london: [[0, '#24261F'], [1, '#FF4F1F']], lisbon: [[0, '#c8f542'], [1, '#E8EADF']], remote: [[0, C.ink], [1, '#2A2C25']] }[v];
    el('rect', { width: 400, height: 300, fill: grad(d, id('s'), sky) }, s);
    if (v === 'london') { el('circle', { cx: 290, cy: 120, r: 46, fill: '#E8EADF' }, s); el('path', { d: 'M0 300 L0 210 L40 210 L40 170 L60 170 L60 210 L110 210 L110 130 L118 110 L126 130 L126 210 L180 210 L180 190 L240 190 L240 220 L300 220 L300 180 L320 160 L340 180 L340 220 L400 220 L400 300Z', fill: C.ink }, s); for (i = 0; i < 6; i++) el('path', { d: 'M' + (i * 70 - 20) + ' 260 Q ' + (i * 70 + 15) + ' 236 ' + (i * 70 + 50) + ' 260', fill: 'none', stroke: C.paper, 'stroke-opacity': .5 }, s); }
    if (v === 'lisbon') { el('circle', { cx: 120, cy: 110, r: 54, fill: C.paper }, s); for (i = 0; i < 4; i++) { var p = 'M0 ' + (190 + i * 30); for (var x = 0; x <= 400; x += 40) p += ' L' + x + ' ' + (190 + i * 30 - Math.abs(Math.sin(x / 80 + i * 1.3)) * 50); el('path', { d: p + ' L400 300 L0 300Z', fill: [C.sun, '#9CC22E', '#5C7A1A', C.ink][i] }, s); } el('rect', { x: 220, y: 236, width: 70, height: 34, rx: 6, fill: C.lime }, s); el('line', { x1: 255, y1: 236, x2: 270, y2: 200, stroke: C.ink, 'stroke-width': 2 }, s); }
    if (v === 'remote') { for (i = 0; i < 60; i++) el('circle', { cx: r() * 400, cy: r() * 300, r: r() * 1.2 + .3, fill: C.paper, 'fill-opacity': .7 }, s); el('circle', { cx: 200, cy: 150, r: 92, fill: 'none', stroke: C.paper, 'stroke-opacity': .5 }, s); for (i = -3; i <= 3; i++) el('ellipse', { cx: 200, cy: 150, rx: Math.abs(92 * Math.cos(i * .45)), ry: 92, fill: 'none', stroke: C.paper, 'stroke-opacity': .25 }, s); el('ellipse', { cx: 200, cy: 150, rx: 92, ry: 26, fill: 'none', stroke: C.lime, 'stroke-width': 2 }, s); el('circle', { cx: 270, cy: 100, r: 8, fill: C.sun }, s); }
  } };
  A.lost = { vb: [1440, 900], draw: function (s, o) {
    var r = rng(o.seed || 13), i;
    for (i = 0; i < 160; i++) el('circle', { cx: r() * 1440, cy: r() * 900, r: r() * 1.4 + .3, fill: C.paper, 'fill-opacity': .5 }, s);
    for (i = 0; i < 9; i++) el('circle', { cx: 720, cy: 450, r: 300 + i * 46, fill: 'none', stroke: C.sun, 'stroke-opacity': (.4 - i * .04).toFixed(2), 'stroke-dasharray': i % 2 ? '2 8' : 'none' }, s);
  } };
  A.thumb = { vb: [200, 90], draw: function (s, o) {
    var k = parseInt(o.kind || 1, 10); el('rect', { width: 200, height: 90, fill: C.ink }, s);
    if (k === 1) { el('circle', { cx: 130, cy: 36, r: 26, fill: C.sun }, s); el('circle', { cx: 138, cy: 32, r: 22, fill: C.ink }, s); el('rect', { x: 14, y: 54, width: 172, height: 26, fill: C.paper }, s); }
    if (k === 2) { el('rect', { x: 14, y: 14, width: 120, height: 22, fill: C.paper }, s); el('rect', { x: 60, y: 42, width: 110, height: 18, fill: C.sun }, s); el('circle', { cx: 150, cy: 30, r: 22, fill: C.paper, 'fill-opacity': .9 }, s); el('rect', { x: 14, y: 66, width: 70, height: 16, fill: C.paper }, s); }
    if (k === 3) { for (var i = 0; i < 6; i++) el('circle', { cx: 100, cy: 100, r: 58 - i * 9, fill: i % 2 ? C.ink : C.sun }, s); el('rect', { x: 40, y: 14, width: 120, height: 16, fill: C.paper }, s); }
    if (k === 4) { for (var j = 0; j < 4; j++) el('rect', { x: 14, y: 12 + j * 19, width: j === 1 ? 172 : 120, height: 13, fill: j === 1 ? C.sun : '#3A3C35' }, s); }
  } };

  function render(svg) {
    if (svg.__vespraArt) return; var name = svg.getAttribute('data-art'), def = A[name]; if (!def) return;
    svg.__vespraArt = true; var o = {}; for (var i = 0; i < svg.attributes.length; i++) { var at = svg.attributes[i]; if (at.name.indexOf('data-') === 0) o[at.name.slice(5)] = at.value; }
    if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 ' + def.vb[0] + ' ' + def.vb[1]);
    if (!svg.getAttribute('preserveAspectRatio')) svg.setAttribute('preserveAspectRatio', def.ratio || (def.slice === false ? 'xMidYMid meet' : 'xMidYMid slice'));
    svg.setAttribute('role', svg.getAttribute('role') || 'img');
    if (!svg.getAttribute('aria-label')) svg.setAttribute('aria-hidden', 'true');
    def.draw(svg, o);
  }
  function renderAll(root) { (root || document).querySelectorAll('svg[data-art]').forEach(render); }

  var style = document.createElement('style');
  style.textContent = '@keyframes wavebar{to{transform:scaleY(.35)}}';
  document.head.appendChild(style);

  window.VespraArt = { render: render, renderAll: renderAll, library: A, colors: C };
  if (document.readyState !== 'loading') renderAll(); else document.addEventListener('DOMContentLoaded', function () { renderAll(); });
})(window);
