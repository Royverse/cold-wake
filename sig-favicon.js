/* Signature favicon: Roy Mootsana's signed tile, alive.
 *
 * Every project in the estate carries the same mark: a #111 tile, the white
 * signature and a 3px ring in the project's accent. This script brings that
 * mark to life in the browser tab, and gives each project its own motion.
 *
 *   1. On load the tile is signed: the signature inks in from left to right,
 *      wet in the project's colour for a moment, then dry and white, and the
 *      ring draws itself round.
 *   2. Every few seconds the project's motif plays once (a comet of light for
 *      Air Canvas, a breath for Mood Support, a goal for TOUCHLINE, ...).
 *   3. After a minute it rests on the still mark, which matches favicon.svg.
 *      Coming back to the tab after a while plays the motif once more.
 *
 * Kind to the machine: frames are drawn to a 64px canvas at about 15 fps and
 * only while something moves; nothing runs while the tab is hidden; with
 * prefers-reduced-motion it never animates. favicon.svg stays the default and
 * the fallback: if anything here is unsupported the page keeps its static icon.
 *
 * Configure on the script tag:
 *   <script src="sig-favicon.js" data-sig-motif="trail" data-sig-accent="#7F77DD" defer></script>
 * Optional: data-sig-life="60" (seconds of idle motion after load).
 * Add ?sigfav=loop to the page URL to keep it looping (for previews).
 *
 * From the app, if it wants to:
 *   document.dispatchEvent(new CustomEvent('sig:ping'))            play the motif once now
 *   document.dispatchEvent(new CustomEvent('sig:badge', {detail: true}))  a small dot, e.g. "come back"
 *
 * This file is generated from brand/favicon/ in Royverse/portfolio-v1 by
 * `node brand/favicon/build.mjs`; edit it there, not in a project copy.
 */
(function () {
  'use strict';

  var GLYPH_D = 'M39.38 98.01L38.75 97.94L38.01 97.25L37.25 95.38L35.62 94.43L34.25 94.07L33.12 93.31L31.75 93.07L30.5 92.37L29.12 92.09L28 91.29L25.62 91.02L22.38 89.31L19 89.06L17.12 87.45L15.62 86.84L14.75 85.9L14.35 84.75L13.6 83.5L13.54 80.12L13.88 79.16L14.88 78.23L17.62 76.82L19.05 75.88L22.88 72.28L24.25 71.58L26 70.2L27.12 69.89L28.07 69.12L29.62 68.26L31.19 67.88L32.25 67.13L34 66.95L35.38 66.09L37 65.94L38.38 65.08L40.18 64.88L41.12 64.2L42.25 63.81L43.12 63.12L44.25 62.8L45.12 62.07L47 61.07L49.5 60.87L51.12 60.03L53 59.91L54.38 59.06L56.12 58.87L57.5 58.02L61.12 57.89L63 56.99L73.62 56.94L74.38 56.76L75.25 56.03L76.31 55.5L77.07 54.12L79.75 51.29L83.25 49.33L85.06 46L87.03 44.12L88.61 43.25L92 40.05L94.97 38.5L96.38 37.55L100.25 33.92L101.39 33.38L103.25 31.91L104.56 31.25L108.99 27L113.25 24.23L114.22 22.75L114.96 22L117.62 20.69L118.88 20.65L119.62 20.83L120.5 21.58L120.87 22.25L120.96 32.25L121.12 33.1L121.5 33.3L122.12 32.93L126.19 29L127.62 28.24L130.12 25.95L132.5 24.6L133.5 23.76L136.25 22.29L142.88 17.88L144.88 17.47L146 16.82L147.38 16.45L148.88 15.63L156.12 15.62L156.75 15.78L157.35 16.25L157.88 16.88L158.32 18.12L159.02 19.25L159.12 23.12L160.06 25.38L160.06 41.12L159.87 41.88L158.25 44.93L157.92 46.25L157.22 47.25L156.79 48.75L153.23 52.25L152.53 54.25L152.64 54.62L153 54.83L221.12 54.9L221.88 55.08L222.26 55.62L222.21 57.38L221.88 57.78L221.12 57.95L149 58.01L148.21 58.5L146.4 61.25L144.5 62.6L143.12 64.53L141.38 65.33L139 67.64L136.38 69.33L132.05 73.62L129.25 75.46L123.77 80.88L119 83.92L116.38 84.41L113.62 86.98L112.88 87.17L109.38 87.27L108.38 87.99L107.26 88.5L105.38 90.09L102.12 90.3L100.75 91.05L99.25 91.34L98.35 92L97 92.35L95.5 93.13L85.75 93.23L85.25 93.38L84.24 94.12L81.5 94.28L80.38 95.07L79.75 95.23L42.88 95.25L42 95.57L39.38 98.01ZM147.87 54.88L148.62 54.6L149.64 53.62L150.24 52.38L150.89 51.5L151.38 49.92L154.82 46.62L155.25 44.82L157.02 41.25L157.06 25.5L156.88 24.75L156.12 23.25L155.96 19.5L155.62 18.96L155 18.7L149.12 18.7L147.62 19.52L146.25 19.78L144.96 20.5L143.12 20.83L137.75 24.5L135.5 25.76L134.5 26.6L130.5 28.91L127.68 31.5L126.42 32.12L125.5 32.89L121.97 36.38L120.45 37.38L119.71 38.5L118.07 40.25L117.69 41.38L117.01 42.38L116.73 43.88L115.71 45.62L112.38 49.15L111.74 50.5L110.06 52.25L109.16 53.5L108.99 54L109.25 54.68L110.12 54.93L147.87 54.88ZM85.93 55.88L88.5 54.93L102 54.91L102.88 54.82L103.47 54.5L104.12 53.17L106.5 50.51L107.12 49.16L109.52 46.5L110.19 45.12L114.52 40.5L115.04 39.25L115.78 38.25L116.04 36.12L117.92 32.88L117.91 25.25L117.62 24.25L117.25 24.16L116.88 24.33L114.75 26.45L109.38 29.95L104.62 34.5L103.36 35.12L101.5 36.6L100.21 37.25L96.75 40.51L93.75 42.09L92.25 43.1L88.54 46.62L87.28 47.5L85.71 50.5L85.12 51.22L83 52.61L81.5 53.32L80.08 55.38L80.25 55.75L80.75 55.93L85.93 55.88ZM81.09 92.12L82.38 91.27L85 91.14L86.75 90.18L95.5 90.09L96.88 89.34L98.38 89.06L99.38 88.36L100.75 88L102 87.29L105.25 86.97L107.09 85.38L108.5 84.99L109.62 84.23L112.62 84.11L113.38 83.91L116.12 81.34L118.88 80.91L123.5 77.84L128.88 72.5L131.57 70.75L135.88 66.48L138.62 64.68L142.95 60.38L144.5 59.41L144.83 58.88L144.8 58.38L144.5 58.06L143.88 57.93L106.5 58.01L105.2 59.12L101.18 63.38L100.68 64.5L100.02 65.38L99.59 66.88L96.2 70.38L95.69 71.5L95 72.43L94.72 73.62L94.42 74.12L93.62 74.84L92.12 75.34L91.43 77.12L90.62 77.86L89.88 78.1L89 77.85L87.98 76.75L87.8 75.5L88 74.25L89 72.41L90.47 70.62L91.11 69.25L96.34 63.75L97.09 62.25L99.57 59.5L99.82 58.88L99.63 58.25L98.62 57.93L86.25 57.94L85.25 58.08L83.25 58.91L76.75 58.95L75.75 59.11L75.12 59.57L74.66 60.5L73.94 61.38L73.56 62.62L72.25 64.14L69.5 66.74L68.14 67.5L67.59 68.62L66.25 70.17L63.5 72.78L62.26 73.62L60.94 75.5L58.4 77.88L57.12 78.56L56.42 79.88L52.14 84.5L51.38 85.95L47.42 90.12L45.83 91.38L45.66 91.75L46 92.08L46.75 92.2L81.09 92.12ZM41.03 92.12L41.59 91.75L43.62 89.57L46.12 87.98L47.38 86.78L48.32 85.62L48.95 84.38L53.13 79.88L53.88 78.45L55.25 76.88L58 74.28L59.17 73.5L60.23 71.88L62.88 69.37L64.25 68.61L64.91 67.38L66.5 65.58L69 63.24L70.26 62.5L71.41 60.75L71.29 60.12L70.62 59.94L61.5 59.97L59.75 60.83L57.38 61.01L56 61.87L54.25 62.05L52.88 62.9L49.62 63.14L48.5 63.81L47.12 64.13L46.25 64.82L45.12 65.14L44.22 65.88L42.62 66.76L41.11 67.12L40 67.89L38.25 68.07L36.75 68.97L35.25 69.08L33.88 69.94L32.12 70.12L31.12 70.83L30 71.21L29.12 71.91L28 72.22L27.12 72.95L25.12 74.09L24.12 74.95L22.97 75.5L19.54 78.75L17.12 80.14L16.67 80.62L16.56 81.5L16.76 82.5L17.43 83.5L17.89 84.75L19.12 85.93L22.5 86.3L25.62 87.96L27.12 88.29L28.12 89.04L30.5 89.31L31.75 90.02L33.11 90.38L34.12 91.08L35.5 91.32L37 92.11L41.03 92.12Z';
  var ESTATE = ['#7F77DD', '#10B981', '#E11D48', '#06B6D4', '#94A3B8', '#0D9488', '#2DD4BF', '#A855F7', '#3B82F6', '#38BDF8', '#F59E0B', '#EA580C', '#C98A2B', '#FF4FD8', '#FACC15', '#3DDC97', '#A3E635'];
  var TAU = Math.PI * 2;
  var INK = '#111';

  // ---------------------------------------------------------------- geometry
  // The ring's centre line: a 61px rounded square at 1.5px, radius 13.5.
  var R0 = 1.5, R1 = 62.5, RC = 13.5, SIDE = (R1 - R0) - 2 * RC, ARC = Math.PI / 2 * RC;
  var PERIM = 4 * SIDE + 4 * ARC;

  function ringPath() {
    var p = new Path2D();
    p.moveTo(R0 + RC, R0);
    p.lineTo(R1 - RC, R0); p.arc(R1 - RC, R0 + RC, RC, -Math.PI / 2, 0);
    p.lineTo(R1, R1 - RC); p.arc(R1 - RC, R1 - RC, RC, 0, Math.PI / 2);
    p.lineTo(R0 + RC, R1); p.arc(R0 + RC, R1 - RC, RC, Math.PI / 2, Math.PI);
    p.lineTo(R0, R0 + RC); p.arc(R0 + RC, R0 + RC, RC, Math.PI, Math.PI * 1.5);
    p.closePath();
    return p;
  }
  function tilePath(r) {
    var p = new Path2D(), a = 0, b = 64;
    p.moveTo(a + r, a);
    p.lineTo(b - r, a); p.arc(b - r, a + r, r, -Math.PI / 2, 0);
    p.lineTo(b, b - r); p.arc(b - r, b - r, r, 0, Math.PI / 2);
    p.lineTo(a + r, b); p.arc(a + r, b - r, r, Math.PI / 2, Math.PI);
    p.lineTo(a, a + r); p.arc(a + r, a + r, r, Math.PI, Math.PI * 1.5);
    p.closePath();
    return p;
  }
  // A point on the ring at u in [0,1), clockwise from the top-left, with its outward normal.
  function onRing(u) {
    var s = ((u % 1) + 1) % 1 * PERIM, seg, k, a, cx, cy;
    var segs = [
      [SIDE, function (d) { return [R0 + RC + d, R0, 0, -1]; }],
      [ARC, function (d) { a = -Math.PI / 2 + d / RC; cx = R1 - RC; cy = R0 + RC; return [cx + RC * Math.cos(a), cy + RC * Math.sin(a), Math.cos(a), Math.sin(a)]; }],
      [SIDE, function (d) { return [R1, R0 + RC + d, 1, 0]; }],
      [ARC, function (d) { a = d / RC; cx = R1 - RC; cy = R1 - RC; return [cx + RC * Math.cos(a), cy + RC * Math.sin(a), Math.cos(a), Math.sin(a)]; }],
      [SIDE, function (d) { return [R1 - RC - d, R1, 0, 1]; }],
      [ARC, function (d) { a = Math.PI / 2 + d / RC; cx = R0 + RC; cy = R1 - RC; return [cx + RC * Math.cos(a), cy + RC * Math.sin(a), Math.cos(a), Math.sin(a)]; }],
      [SIDE, function (d) { return [R0, R1 - RC - d, -1, 0]; }],
      [ARC, function (d) { a = Math.PI + d / RC; cx = R0 + RC; cy = R0 + RC; return [cx + RC * Math.cos(a), cy + RC * Math.sin(a), Math.cos(a), Math.sin(a)]; }]
    ];
    for (k = 0; k < segs.length; k++) {
      seg = segs[k];
      if (s <= seg[0] || k === segs.length - 1) { var r = seg[1](Math.min(s, seg[0])); return { x: r[0], y: r[1], nx: r[2], ny: r[3] }; }
      s -= seg[0];
    }
  }

  // ------------------------------------------------------------------ colour
  function hex(c) {
    c = String(c || '#fff').replace('#', '');
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var n = parseInt(c.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(c, a) { var h = hex(c); return 'rgba(' + h[0] + ',' + h[1] + ',' + h[2] + ',' + (a == null ? 1 : a) + ')'; }
  function mix(c1, c2, t) {
    var a = hex(c1), b = hex(c2);
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }

  // ------------------------------------------------------------------ easing
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function outCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function inOutSine(x) { return -(Math.cos(Math.PI * x) - 1) / 2; }
  function bell(x) { return Math.sin(Math.PI * clamp(x)); }
  function rand(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  // ------------------------------------------------------------- the canvas
  function Painter(size) {
    var cv = document.createElement('canvas');
    cv.width = cv.height = size;
    this.cv = cv; this.g = cv.getContext('2d'); this.scale = size / 64;
    // The signature, drawn once onto its own layer so it can be revealed, tinted or lit.
    var gl = document.createElement('canvas'); gl.width = gl.height = size;
    var gg = gl.getContext('2d');
    gg.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    gg.translate(6, 21.45); gg.scale(52 / 212, 21.09 / 86); gg.translate(-12, -14);
    var path = new Path2D(GLYPH_D);
    gg.fillStyle = gg.strokeStyle = '#fff'; gg.lineWidth = 5; gg.lineJoin = 'round';
    gg.fill(path, 'evenodd'); gg.stroke(path);
    this.glyphLayer = gl;
    this.tmp = document.createElement('canvas'); this.tmp.width = this.tmp.height = size;
    this.ring = ringPath(); this.tile = tilePath(15);
  }

  // The kit every motif draws with. Coordinates are always the 64px tile.
  function kit(P, accent) {
    var g = P.g, s = P.scale;
    var K = {
      g: g, accent: accent, onRing: onRing, perim: PERIM, rgba: rgba, mix: mix, estate: ESTATE,
      seg: seg, clamp: clamp, outCubic: outCubic, inOutSine: inOutSine, bell: bell, rand: rand,
      tile: function (color) { g.fillStyle = color || INK; g.fill(P.tile); },
      ring: function (style, width, alpha) {
        g.save(); g.globalAlpha = alpha == null ? 1 : alpha;
        g.lineWidth = width || 3; g.strokeStyle = style || accent; g.stroke(P.ring); g.restore();
      },
      ringPart: function part(from, len, style, width, alpha) {
        // Part of the ring from u=from for a length (both 0..1), by dashing.
        if (len <= 0) return;
        if (len >= 1) { K.ring(style, width, alpha); return; }
        from = ((from % 1) + 1) % 1;
        if (from + len > 1) { part(from, 1 - from, style, width, alpha); part(0, from + len - 1, style, width, alpha); return; }
        g.save(); g.globalAlpha = alpha == null ? 1 : alpha;
        g.lineWidth = width || 3; g.strokeStyle = style || accent; g.lineCap = 'butt';
        g.setLineDash([len * PERIM, 2 * PERIM]); g.lineDashOffset = -from * PERIM;
        g.stroke(P.ring); g.restore();
      },
      ringPath: P.ring,
      clipTile: function () { g.clip(P.tile); },
      // The signature: whole, or revealed up to x, tinted, at an alpha.
      glyph: function (o) {
        o = o || {};
        var a = o.alpha == null ? 1 : o.alpha;
        if (!o.tint && o.upTo == null) { g.save(); g.globalAlpha = a; g.drawImage(P.glyphLayer, 0, 0, 64, 64); g.restore(); return; }
        var t = P.tmp, tg = t.getContext('2d');
        tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, t.width, t.height);
        tg.drawImage(P.glyphLayer, 0, 0);
        tg.setTransform(s, 0, 0, s, 0, 0);
        if (o.upTo != null) { tg.globalCompositeOperation = 'destination-in'; tg.fillStyle = '#000'; tg.fillRect(0, 0, o.upTo, 64); }
        if (o.tint) { tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = typeof o.tint === 'function' ? o.tint(tg) : o.tint; tg.fillRect(0, 0, 64, 64); }
        g.save(); g.globalAlpha = a; g.drawImage(t, 0, 0, 64, 64); g.restore();
      },
      glow: function (x, y, r, color, a) {
        var gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, rgba(color, a == null ? 1 : a)); gr.addColorStop(1, rgba(color, 0));
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      },
      dot: function (x, y, r, color) { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    };
    return K;
  }

  // ------------------------------------------------------------------ motifs
  // Each motif: dur (ms of one play), every (ms between plays), and draw(K, p)
  // for p in 0..1. draw paints over the tile; it calls K.glyph() and K.ring()
  // itself so it can put things behind or in front. noRing: the still mark has
  // no ring (the portfolio itself).
  var M = {};

  // The portfolio: every project's colour draws once round the ring and away.
  M.estate = {
    noRing: true, dur: 3400, every: 14000,
    draw: function (K, p) {
      var n = K.estate.length, i, head = K.outCubic(K.seg(p, 0, 0.6)), tail = Math.pow(K.seg(p, 0.42, 1), 2), turn = 0.18 * K.inOutSine(p);
      K.glyph();
      for (i = 0; i < n; i++) {
        var a = Math.max(i / n, tail), b = Math.min((i + 1) / n, head);
        if (b > a) K.ringPart(a + turn, b - a + 0.003, K.estate[i], 3);
      }
    }
  };

  // Air Canvas: a fingertip of light draws once round the ring.
  M.trail = {
    dur: 2000, every: 7500,
    draw: function (K, p) {
      var u = K.inOutSine(p) * 1.1 - 0.05, i, n = 26, len = 0.42, fade = 1 - K.seg(p, 0.86, 1);
      K.glyph(); K.ring(null, 3, 0.75);
      for (i = 0; i < n; i++) {
        var f = i / n; if (u - f * len < 0) break;
        K.ringPart(u - f * len - len / n, len / n + 0.003, K.mix('#ffffff', K.accent, Math.min(1, f * 2.2)), 3 + 3 * Math.pow(1 - f, 2), (1 - f) * fade);
      }
      var h = K.onRing(u);
      if (u > 0) { K.glow(h.x, h.y, 10, K.accent, fade); K.dot(h.x, h.y, 2.6 * fade + 0.01, 'rgba(255,255,255,' + fade + ')'); }
    }
  };

  // not financial advice.: a ticker underlines the signature and closes up.
  M.ticker = {
    dur: 2600, every: 9000,
    draw: function (K, p) {
      var g = K.g, r = K.rand(7), pts = [], i, v = 0, N = 28, x0 = 9, x1 = 55, y0 = 53;
      for (i = 0; i < N; i++) { v += (r() - 0.42) * 2.4; pts.push(v); }
      var show = K.outCubic(K.seg(p, 0, 0.7)), fade = 1 - K.seg(p, 0.82, 1), last = Math.max(1, Math.floor(show * (N - 1)));
      var lo = Math.min.apply(0, pts), hi = Math.max.apply(0, pts);
      K.glyph(); K.ring(null, 3);
      g.save(); g.globalAlpha = fade; g.lineWidth = 2.2; g.lineJoin = g.lineCap = 'round';
      g.beginPath();
      for (i = 0; i <= last; i++) { var x = x0 + (x1 - x0) * i / (N - 1), y = y0 - 7 * (pts[i] - lo) / (hi - lo || 1) + 3.5; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      var grd = g.createLinearGradient(x0, 0, x1, 0); grd.addColorStop(0, K.rgba(K.accent, 0.25)); grd.addColorStop(1, K.accent);
      g.strokeStyle = grd; g.stroke();
      var lx = x0 + (x1 - x0) * last / (N - 1), ly = y0 - 7 * (pts[last] - lo) / (hi - lo || 1) + 3.5;
      K.glow(lx, ly, 5, K.accent, 0.8); K.dot(lx, ly, 1.6, '#fff');
      g.restore();
      if (p > 0.66) K.ring('#fff', 3, 0.5 * K.bell(K.seg(p, 0.66, 0.9)));
    }
  };

  // Mood Support: the ring breathes, in for four, out for four.
  M.breath = {
    dur: 8000, every: 8000,
    draw: function (K, p) {
      var g = K.g, b = K.inOutSine(p < 0.5 ? p * 2 : 2 - p * 2);
      g.save(); K.clipTile();
      var gr = g.createRadialGradient(32, 32, 6, 32, 32, 46);
      gr.addColorStop(0, K.rgba(K.accent, 0)); gr.addColorStop(1, K.rgba(K.accent, 0.38 * b));
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.restore();
      K.glyph();
      K.ring(K.rgba(K.accent, 0.35 * b), 3 + 5 * b);
      K.ring(null, 3);
    }
  };

  // AR Portal: a portal opens behind the signature, turns, and closes.
  M.portal = {
    dur: 2400, every: 9500,
    draw: function (K, p) {
      var g = K.g, o = K.bell(p), r = 4 + 24 * K.outCubic(o), i;
      g.save(); K.clipTile();
      var gr = g.createRadialGradient(32, 32, 0, 32, 32, r);
      gr.addColorStop(0, K.rgba('#ffffff', 0.55 * o)); gr.addColorStop(0.35, K.rgba(K.accent, 0.55 * o)); gr.addColorStop(1, K.rgba(K.accent, 0));
      g.fillStyle = gr; g.beginPath(); g.arc(32, 32, r, 0, 2 * Math.PI); g.fill();
      g.lineWidth = 1.6; g.strokeStyle = K.rgba(K.accent, 0.9 * o); g.setLineDash([3, 3.5]); g.lineDashOffset = -p * 40;
      g.beginPath(); g.arc(32, 32, r * 0.92, 0, 2 * Math.PI); g.stroke();
      g.restore();
      K.glyph();
      K.ring(null, 3);
      for (i = 0; i < 4; i++) K.ringPart(i / 4 + p * 0.5, 0.06 * o, '#fff', 3, o);
    }
  };

  // Midnight OS: the ring boots like a progress bar, then the cursor blinks.
  M.boot = {
    dur: 2800, every: 10500,
    draw: function (K, p) {
      var g = K.g, q = K.seg(p, 0, 0.55), steps = Math.floor(q * 9) / 9;
      K.glyph();
      K.ring(null, 3, 0.25);
      K.ringPart(0, steps, null, 3);
      if (p > 0.55) {
        var blink = Math.floor((p - 0.55) / 0.075) % 2 === 0;
        if (blink) { g.fillStyle = '#fff'; g.fillRect(47, 48, 5, 8); }
        K.ring('#fff', 3, 0.35 * K.bell(K.seg(p, 0.55, 0.75)));
      }
    }
  };

  // LUMINARY: a firefly circles the tile and lights the signature as it passes.
  M.firefly = {
    dur: 3400, every: 9500,
    draw: function (K, p) {
      var g = K.g, u = 0.62 + K.inOutSine(p) * 1.0, fade = K.bell(p), i;
      var pathPt = function (w) { var q = K.onRing(w); return { x: q.x - q.nx * 6, y: q.y - q.ny * 6 }; };
      var h = pathPt(u);
      K.glyph();
      // where the light is, the signature catches it
      K.glyph({ tint: function (tg) { var gr = tg.createRadialGradient(h.x, h.y, 0, h.x, h.y, 22); gr.addColorStop(0, K.rgba(K.accent, 0.95)); gr.addColorStop(1, K.rgba(K.accent, 0)); return gr; }, alpha: fade });
      K.ring(null, 3);
      for (i = 1; i < 10; i++) { var t = pathPt(u - i * 0.012); K.dot(t.x, t.y, 1.2 * (1 - i / 10), K.rgba(K.accent, 0.6 * fade * (1 - i / 10))); }
      K.glow(h.x, h.y, 9, K.accent, 0.85 * fade);
      K.dot(h.x, h.y, 1.7, 'rgba(255,255,255,' + fade + ')');
    }
  };

  // Wonderwave: a wave runs round the ring.
  M.wave = {
    dur: 2200, every: 8500,
    draw: function (K, p) {
      var g = K.g, amp = 2.4 * K.bell(p), n = 160, i;
      K.glyph();
      g.save(); g.lineWidth = 3; g.strokeStyle = K.accent; g.lineJoin = 'round'; g.beginPath();
      for (i = 0; i <= n; i++) {
        var u = i / n, q = K.onRing(u), d = amp * Math.sin(TAU * (6 * u - 2 * p)) * (0.6 + 0.4 * Math.sin(TAU * (u + p)));
        var x = q.x + q.nx * d, y = q.y + q.ny * d;
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.closePath(); g.stroke(); g.restore();
    }
  };

  // ECHO: a voice goes out from the signature in rings.
  M.echo = {
    dur: 2600, every: 8500,
    draw: function (K, p) {
      var g = K.g, i, bright = 0;
      g.save(); K.clipTile();
      for (i = 0; i < 3; i++) {
        var q = K.seg(p, i * 0.18, i * 0.18 + 0.62); if (q <= 0 || q >= 1) continue;
        var r = 6 + 34 * K.outCubic(q), a = (1 - q) * 0.85;
        g.lineWidth = 2.2 * (1 - q) + 0.6; g.strokeStyle = K.rgba(K.accent, a);
        g.beginPath(); g.arc(32, 32, r, 0, TAU); g.stroke();
        if (r > 26) bright = Math.max(bright, a);
      }
      g.restore();
      K.glyph();
      K.ring(null, 3);
      if (bright) K.ring('#fff', 3, bright * 0.6);
    }
  };

  // milkyway.ai: stars come out around the signature and one falls.
  M.stars = {
    dur: 3200, every: 9500,
    draw: function (K, p) {
      var g = K.g, r = K.rand(11), i, env = K.bell(p);
      var spots = [[10, 11], [19, 8], [30, 12], [41, 7], [52, 12], [12, 52], [24, 56], [37, 51], [49, 55], [56, 47], [7, 33], [58, 26]];
      K.glyph();
      for (i = 0; i < spots.length; i++) {
        var ph = r(), tw = 0.5 + 0.5 * Math.sin(TAU * (p * 2.5 + ph)), s = spots[i];
        var a = env * (0.35 + 0.65 * tw), rad = 0.6 + 1.0 * tw * env;
        K.glow(s[0], s[1], 3.2, K.accent, 0.5 * a); K.dot(s[0], s[1], rad, 'rgba(255,255,255,' + a + ')');
      }
      var q = K.seg(p, 0.35, 0.7);
      if (q > 0 && q < 1) {
        var x = 8 + 44 * q, y = 6 + 10 * q, tail = 9;
        var grd = g.createLinearGradient(x - tail, y - tail * 0.23, x, y); grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(1, 'rgba(255,255,255,' + K.bell(q) + ')');
        g.save(); g.strokeStyle = grd; g.lineWidth = 1.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - tail, y - tail * 0.23); g.lineTo(x, y); g.stroke(); g.restore();
      }
      K.ring(null, 3);
    }
  };

  // Cold Wake: frost creeps in from the corners, a glint crosses, it thaws.
  M.frost = {
    dur: 2800, every: 10500,
    draw: function (K, p) {
      var g = K.g, grow = K.outCubic(K.seg(p, 0, 0.45)), thaw = 1 - K.seg(p, 0.7, 1), i, j;
      var corners = [[7, 7, 1, 1], [57, 7, -1, 1], [57, 57, -1, -1], [7, 57, 1, -1]];
      g.save(); K.clipTile();
      for (i = 0; i < 4; i++) {
        var c = corners[i], L = 11 * grow;
        g.strokeStyle = K.rgba('#e6f6ff', 0.85 * thaw); g.lineWidth = 1.1; g.lineCap = 'round';
        for (j = 0; j < 6; j++) {
          var a = j / 6 * Math.PI * 2 + 0.3, ex = c[0] + Math.cos(a) * L, ey = c[1] + Math.sin(a) * L;
          g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(ex, ey); g.stroke();
          var mx = c[0] + Math.cos(a) * L * 0.55, my = c[1] + Math.sin(a) * L * 0.55, b = L * 0.3;
          g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + Math.cos(a + 0.7) * b, my + Math.sin(a + 0.7) * b);
          g.moveTo(mx, my); g.lineTo(mx + Math.cos(a - 0.7) * b, my + Math.sin(a - 0.7) * b); g.stroke();
        }
        K.glow(c[0], c[1], 12 * grow, K.accent, 0.35 * thaw);
      }
      g.restore();
      K.glyph();
      var s = K.seg(p, 0.35, 0.75);
      if (s > 0 && s < 1) K.glyph({ tint: function (tg) { var x = -10 + 84 * s, gr = tg.createLinearGradient(x - 10, 0, x + 10, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, K.rgba(K.accent, 1)); gr.addColorStop(1, 'rgba(255,255,255,0)'); return gr; } });
      K.ring(K.mix(K.accent, '#ffffff', 0.45 * grow * thaw), 3);
    }
  };

  // Overtone: the top and bottom of the ring are plucked strings.
  M.strings = {
    dur: 2000, every: 7500,
    draw: function (K, p) {
      var g = K.g, decay = Math.exp(-3.2 * p) * (1 - K.seg(p, 0.9, 1)), i;
      K.glyph();
      K.ring(null, 3);
      g.save(); g.lineWidth = 3; g.lineCap = 'round';
      [[1.5, 3, 0], [62.5, 2, 0.3]].forEach(function (s) {
        g.strokeStyle = '#111'; g.lineWidth = 3.6; g.lineCap = 'butt'; g.beginPath(); g.moveTo(15, s[0]); g.lineTo(49, s[0]); g.stroke();
        g.strokeStyle = K.mix(K.accent, '#ffffff', 0.35 * decay); g.lineWidth = 3; g.lineCap = 'round';
        g.beginPath();
        for (i = 0; i <= 34; i++) {
          var x = 15 + i, ph = i / 34, d = 2.6 * decay * Math.sin(Math.PI * ph) * Math.sin(TAU * (s[1] * 6 * p + s[2]));
          if (s[0] < 32) d = -d;
          i ? g.lineTo(x, s[0] + d) : g.moveTo(x, s[0] + d);
        }
        g.stroke();
      });
      g.restore();
    }
  };

  // Roy's Atelier Studio: light catches the brass and runs round it.
  M.brass = {
    dur: 2300, every: 8500,
    draw: function (K, p) {
      var u = K.inOutSine(p) * 1.2 - 0.1, env = K.bell(p), i, n = 18, w = 0.016;
      K.glyph({ tint: function (tg) { var x = -14 + 92 * p, gr = tg.createLinearGradient(x - 9, 0, x + 9, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, K.rgba('#ffc98a', 0.95)); gr.addColorStop(1, 'rgba(255,255,255,0)'); return gr; } });
      K.ring(null, 3);
      for (i = 0; i < n; i++) {
        var f = Math.abs(i - n / 2) / (n / 2);
        K.ringPart(u + (i - n / 2) * w, w + 0.002, K.mix(K.accent, '#fff6e6', Math.pow(1 - f, 1.5) * env), 3 + 2 * (1 - f) * env);
      }
      var h = K.onRing(u);
      K.glow(h.x, h.y, 11, '#ffcf8f', 0.75 * env);
      K.dot(h.x, h.y, 1.6 * env + 0.01, 'rgba(255,255,255,' + env + ')');
    }
  };

  // Mother City: the sun goes down behind the mountain, the sky warms, and comes back.
  M.golden = {
    dur: 4200, every: 12000,
    draw: function (K, p) {
      var g = K.g, env = K.bell(p), sx = 12 + 40 * p, sy = 51 - 13 * Math.sin(Math.PI * p);
      g.save(); K.clipTile();
      var sky = g.createLinearGradient(0, 64, 0, 30);
      sky.addColorStop(0, K.rgba('#ff8a3d', 0.45 * env)); sky.addColorStop(0.55, K.rgba(K.accent, 0.18 * env)); sky.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = sky; g.fillRect(0, 30, 64, 34);
      K.glow(sx, sy, 9, '#ffb347', 0.75 * env);
      K.dot(sx, sy, 3.1, K.rgba('#ffd27a', env));
      // Table Mountain with Devil's Peak to the left and Lion's Head to the right
      g.fillStyle = '#0b0b0b'; g.strokeStyle = K.rgba(K.accent, 0.9 * env); g.lineWidth = 1;
      g.beginPath();
      g.moveTo(0, 64); g.lineTo(0, 59); g.lineTo(8, 55); g.lineTo(13, 50.5); g.lineTo(16, 49); g.lineTo(39, 49); g.lineTo(42, 51.5);
      g.lineTo(46, 53); g.lineTo(49, 50.5); g.lineTo(51.5, 51); g.lineTo(55, 55); g.lineTo(64, 58); g.lineTo(64, 64); g.closePath();
      g.fill(); g.stroke();
      g.restore();
      K.glyph();
      K.ring(K.mix(K.accent, '#ff7a45', 0.55 * env), 3);
    }
  };

  // STRIKELIGHT: lightning cracks the tile, the frame flickers, it lands.
  M.strike = {
    dur: 1000, every: 6500,
    draw: function (K, p) {
      var g = K.g, hit = K.seg(p, 0.08, 0.16) * (1 - K.seg(p, 0.16, 0.5)), shake = p > 0.08 && p < 0.35 ? (1 - p / 0.35) : 0, alt = '#38E4FF';
      g.save();
      if (shake) g.translate(Math.sin(p * 90) * 1.1 * shake, Math.cos(p * 70) * 0.8 * shake);
      g.save(); K.clipTile();
      g.fillStyle = K.rgba(K.accent, 0.28 * hit); g.fillRect(0, 0, 64, 64);
      if (hit > 0.02) {
        var bolt = [[41, 2], [31, 24], [38, 25], [24, 47], [30, 48], [19, 63]];
        g.lineJoin = 'miter'; g.lineCap = 'round';
        [[7, K.rgba(K.accent, 0.35 * hit)], [3, K.rgba(alt, 0.9 * hit)], [1.2, 'rgba(255,255,255,' + hit + ')']].forEach(function (l) {
          g.lineWidth = l[0]; g.strokeStyle = l[1]; g.beginPath();
          bolt.forEach(function (b, i) { i ? g.lineTo(b[0], b[1]) : g.moveTo(b[0], b[1]); }); g.stroke();
        });
      }
      g.restore();
      K.glyph();
      var flick = p < 0.45 && Math.floor(p * 40) % 2 === 0;
      K.ring(flick ? alt : K.accent, 3 + 1.5 * hit);
      g.restore();
    }
  };

  // TOUCHLINE: a ball is struck from the touchline into the top corner.
  M.goal = {
    dur: 1900, every: 8500,
    draw: function (K, p) {
      var g = K.g, q = K.seg(p, 0, 0.55), x = 9 + 43 * K.outCubic(q), y = 56 - 44 * Math.sin(Math.PI / 2 * K.outCubic(q)) + 6 * q * q;
      var net = K.bell(K.seg(p, 0.5, 1)), out = 1 - K.seg(p, 0.85, 1);
      K.glyph();
      K.ring(null, 3);
      if (net > 0) { K.ring('#fff', 3, 0.55 * net); K.glow(52, 12, 16, K.accent, 0.5 * net); }
      if (out > 0) {
        var i; for (i = 1; i < 6; i++) { var qq = Math.max(0, q - i * 0.035), tx = 9 + 43 * K.outCubic(qq), ty = 56 - 44 * Math.sin(Math.PI / 2 * K.outCubic(qq)) + 6 * qq * qq; K.dot(tx, ty, 2.6 * (1 - i / 6), K.rgba(K.accent, 0.3 * (1 - i / 6) * out)); }
        g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(p * 14);
        K.dot(0, 0, 3.4, '#fff');
        g.fillStyle = '#111'; g.beginPath(); g.arc(0, 0, 1.15, 0, TAU); g.fill();
        for (i = 0; i < 5; i++) { var a = i / 5 * TAU; g.beginPath(); g.arc(Math.cos(a) * 2.7, Math.sin(a) * 2.7, 0.75, 0, TAU); g.fill(); }
        g.restore();
      }
    }
  };

  // Halftone: the ring turns to print dots and a wave of ink runs through them.
  M.halftone = {
    dur: 2600, every: 8500,
    draw: function (K, p) {
      var g = K.g, env = K.bell(p), i, n = 44, x, y;
      g.save(); K.clipTile();
      for (y = 4; y < 64; y += 6) for (x = 4 + (y / 6 % 2) * 3; x < 64; x += 6) {
        var d = (x + y) / 128, w = Math.max(0, Math.sin(Math.PI * (p * 1.6 - d)));
        if (w > 0.02) K.dot(x, y, 1.25 * w * env, 'rgba(255,255,255,' + (0.22 * env) + ')');
      }
      g.restore();
      K.glyph();
      K.ring(null, 3, 1 - env);
      for (i = 0; i < n; i++) {
        var q = K.onRing(i / n), w2 = 0.45 + 0.55 * Math.abs(Math.sin(Math.PI * (i / n * 3 - p * 2)));
        K.dot(q.x, q.y, 1.9 * w2 * env + 0.001, K.rgba(K.accent, env));
      }
    }
  };

  // The design system: the ring comes apart into tokens, each takes a colour, they snap home.
  M.tokens = {
    dur: 2600, every: 10000,
    draw: function (K, p) {
      var n = 12, i, apart = K.bell(K.seg(p, 0, 0.75)), gap = 0.022 * apart;
      K.glyph();
      for (i = 0; i < n; i++) {
        var home = K.seg(p, 0.45 + i * 0.03, 0.6 + i * 0.03);
        var col = K.mix(K.estate[(i * 5) % K.estate.length], K.accent, home);
        K.ringPart(i / n + gap / 2, 1 / n - gap + 0.0015, apart > 0.01 ? col : K.accent, 3);
      }
    }
  };

  // Launchworthy: a scan passes down the tile and the ring checks off, corner by corner.
  M.scan = {
    dur: 2000, every: 9000,
    draw: function (K, p) {
      var g = K.g, s = K.seg(p, 0, 0.55), y = 4 + 56 * K.inOutSine(s), i;
      g.save(); K.clipTile();
      if (s > 0 && s < 1) {
        var gr = g.createLinearGradient(0, y - 10, 0, y); gr.addColorStop(0, K.rgba(K.accent, 0)); gr.addColorStop(1, K.rgba(K.accent, 0.35));
        g.fillStyle = gr; g.fillRect(0, y - 10, 64, 10);
        g.fillStyle = K.rgba(K.accent, 0.9); g.fillRect(4, y - 0.6, 56, 1.2);
      }
      g.restore();
      K.glyph();
      K.ring(null, 3, 0.35);
      for (i = 0; i < 4; i++) { var c = K.seg(p, 0.45 + i * 0.09, 0.55 + i * 0.09); if (c > 0) K.ringPart(i / 4, c / 4, null, 3); }
      var done = K.bell(K.seg(p, 0.82, 1));
      if (done) K.ring('#fff', 3, 0.45 * done);
    }
  };

  // The quiet default, for a project without a motif of its own: a slow shine.
  M.shine = {
    dur: 1800, every: 9000,
    draw: function (K, p) {
      K.glyph(); K.ring(null, 3);
      var s = p; K.glyph({ tint: function (tg) { var x = -12 + 88 * s, gr = tg.createLinearGradient(x - 8, 0, x + 8, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, K.rgba(K.accent, 1)); gr.addColorStop(1, 'rgba(255,255,255,0)'); return gr; } });
    }
  };

  // ------------------------------------------------------------- the frames
  var SIGN = 950, RING_AT = 420, RING = 700, INTRO = 1500;

  // Paint one frame. phase: 'still' | 'intro' (t ms) | 'motif' (p 0..1).
  function paint(P, cfg, phase, t, badge) {
    var g = P.g, motif = M[cfg.motif] || M.shine, K = kit(P, cfg.accent);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, P.cv.width, P.cv.height);
    g.setTransform(P.scale, 0, 0, P.scale, 0, 0);
    K.tile();
    if (phase === 'motif') {
      g.save(); motif.draw(K, clamp(t)); g.restore();
    } else if (phase === 'intro') {
      var s = outCubic(seg(t, 0, SIGN)), edge = 4 + 56 * s;
      K.glyph({ upTo: edge });
      if (s < 1) K.glyph({ upTo: edge, tint: function (tg) { var gr = tg.createLinearGradient(edge - 14, 0, edge, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, cfg.accent === '#FFFFFF' || cfg.accent === '#ffffff' ? '#9aa0a6' : cfg.accent); return gr; } });
      var r = outCubic(seg(t, RING_AT, RING_AT + RING));
      if (motif.noRing) { if (r > 0) { var i, n = ESTATE.length; for (i = 0; i < n; i++) { if (i / n > r) break; K.ringPart(i / n, Math.min((i + 1) / n, r) - i / n + 0.004, ESTATE[i], 3, 1 - seg(t, RING_AT + RING, INTRO + 600)); } } }
      else if (r > 0) K.ringPart(0, r, null, 3);
    } else {
      K.glyph();
      if (!motif.noRing) K.ring(null, 3);
    }
    if (badge) {
      g.fillStyle = INK; g.beginPath(); g.arc(52, 12, 9, 0, TAU); g.fill();
      g.fillStyle = motif.noRing ? '#fff' : cfg.accent; g.beginPath(); g.arc(52, 12, 6.2, 0, TAU); g.fill();
    }
    return P.cv;
  }

  // For previews and the build: paint any moment onto your own canvas.
  function frame(canvas, cfg, phase, t, badge) {
    var P = canvas.__sigPainter;
    if (!P || P.cv.width !== canvas.width) { P = new Painter(canvas.width); canvas.__sigPainter = P; }
    paint(P, cfg, phase, t, badge);
    var c = canvas.getContext('2d'); c.clearRect(0, 0, canvas.width, canvas.height); c.drawImage(P.cv, 0, 0);
    return canvas;
  }

  var api = { motifs: M, frame: frame, estate: ESTATE, timing: { intro: INTRO } };
  window.SigFavicon = api;

  // --------------------------------------------------------- the live icon
  var doc = document;
  var me = doc.currentScript || doc.querySelector('script[data-sig-motif]');
  if (!me || !me.getAttribute('data-sig-motif')) return;
  if (!window.Path2D || !doc.createElement('canvas').getContext) return;

  var cfg = { motif: me.getAttribute('data-sig-motif'), accent: me.getAttribute('data-sig-accent') || '#ffffff' };
  var motif = M[cfg.motif] || M.shine;
  var LOOP = /[?&]sigfav=loop\b/.test(location.search);
  var LIFE = LOOP ? 1e12 : (parseFloat(me.getAttribute('data-sig-life')) || 60) * 1000;
  var STEP = 66, AGAIN = 12000;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var P = new Painter(64);
  var last = '', badge = false;
  var t0 = 0, until = 0, play = -1, next = 0, timer = 0, hiddenAt = 0, intro = true;

  // Every <link rel="icon"> shows the frame while it moves (whichever one the
  // browser picked), and gets its own file back at rest. The list is read
  // again each time, so links a framework adds or replaces later are included.
  function iconLinks() {
    var ls = [].slice.call(doc.querySelectorAll('link[rel~="icon"]'));
    if (!ls.length) { var l = doc.createElement('link'); l.rel = 'icon'; doc.head.appendChild(l); ls = [l]; }
    ls.forEach(function (l) { if (!l.__sigOwn) l.__sigOwn = { href: l.getAttribute('href'), type: l.getAttribute('type') }; });
    return ls;
  }
  function show(phase, t) {
    var url = paint(P, cfg, phase, t, badge).toDataURL('image/png');
    if (url === last) return;
    last = url;
    iconLinks().forEach(function (l) { l.type = 'image/png'; l.href = url; });
  }
  function still() {
    if (badge) { show('still', 0); return; }
    // At rest favicon.svg is the same picture, sharper: hand it back.
    if (!last) return;
    last = '';
    iconLinks().forEach(function (l) {
      var o = l.__sigOwn;
      if (!o || o.href == null) return;
      if (o.type) l.setAttribute('type', o.type); else l.removeAttribute('type');
      l.setAttribute('href', o.href);
    });
  }
  function moving() { return !(reduce && reduce.matches); }

  function tick() {
    timer = 0;
    if (doc.hidden) return;
    var now = performance.now();
    if (!t0) { t0 = now; until = now + LIFE; next = now + INTRO + 1800; }
    var t = now - t0;
    if (intro) {
      if (t < INTRO + 600) { show('intro', t); timer = setTimeout(tick, STEP); return; }
      intro = false; still();
    }
    if (play >= 0) {
      var p = (now - play) / motif.dur;
      if (p < 1) { show('motif', p); timer = setTimeout(tick, STEP); return; }
      play = -1;
      next = now + Math.max(0, motif.every - motif.dur);
      if (next > now) still();
    }
    if (now >= until) { still(); return; }
    if (now >= next) { play = now; tick(); return; }
    timer = setTimeout(tick, Math.min(next - now, 1000));
  }
  function start() { clearTimeout(timer); timer = 0; if (moving()) tick(); else still(); }

  doc.addEventListener('visibilitychange', function () {
    clearTimeout(timer); timer = 0;
    if (doc.hidden) { hiddenAt = performance.now(); if (play >= 0 || intro) { play = -1; intro = false; } still(); return; }
    var now = performance.now();
    if (hiddenAt && now - hiddenAt > AGAIN && moving()) { until = Math.max(until, now + 20000); next = now + 400; }
    start();
  });
  doc.addEventListener('sig:ping', function () { if (!moving() || doc.hidden) return; until = Math.max(until, performance.now() + 15000); if (play < 0 && !intro) { next = 0; start(); } });
  doc.addEventListener('sig:badge', function (e) { badge = !!(e && e.detail); if (play < 0 && !intro) still(); });
  api.ping = function () { doc.dispatchEvent(new CustomEvent('sig:ping')); };
  api.badge = function (on) { doc.dispatchEvent(new CustomEvent('sig:badge', { detail: on })); };

  if (doc.hidden) { hiddenAt = performance.now(); intro = false; } else start();
})();
