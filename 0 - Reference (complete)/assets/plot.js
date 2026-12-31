/* ============================================================
   plot.js — tiny dependency-free plotting + interactive-demo kit
   Exposes window.Course = { plot, bars, demo, svg, math, fmt, eng }
   Everything is SVG and themed through CSS variables.
   ============================================================ */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var uid = 0;

  function S(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function H(tag, cls, parent, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function $(x) { return typeof x === 'string' ? document.querySelector(x) : x; }

  /* ---------------- number formatting ---------------- */
  var SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function fmt(v, digits) {
    if (v == null || !isFinite(v)) return '–';
    digits = digits || 3;
    var a = Math.abs(v);
    if (a === 0) return '0';
    if (a >= 1e5 || a < 1e-3) {
      var e = Math.floor(Math.log10(a));
      var m = v / Math.pow(10, e);
      var ms = parseFloat(m.toPrecision(digits)).toString();
      if (ms === '10' || ms === '-10') { ms = ms.replace('10', '1'); e += 1; }
      return (ms === '1' ? '' : ms === '-1' ? '−' : ms.replace('-', '−') + '×') + '10' + sup(e);
    }
    return parseFloat(v.toPrecision(digits)).toString().replace('-', '−');
  }
  var PRE = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f'], [1e-18, 'a']];
  function eng(v, unit, digits) {
    if (v == null || !isFinite(v)) return '–';
    if (v === 0) return '0 ' + (unit || '');
    var a = Math.abs(v);
    for (var i = 0; i < PRE.length; i++) {
      if (a >= PRE[i][0] * 0.9995) return parseFloat((v / PRE[i][0]).toPrecision(digits || 3)).toString().replace('-', '−') + ' ' + PRE[i][1] + (unit || '');
    }
    return fmt(v, digits) + ' ' + (unit || '');
  }

  /* ---------------- math helpers ---------------- */
  var M = {
    q: 1.602176634e-19, kB: 1.380649e-23, h: 6.62607015e-34, c: 299792458, eps0: 8.8541878128e-12,
    linspace: function (a, b, n) { var o = []; for (var i = 0; i < n; i++) o.push(a + (b - a) * i / (n - 1)); return o; },
    logspace: function (a, b, n) { var la = Math.log10(a), lb = Math.log10(b), o = []; for (var i = 0; i < n; i++) o.push(Math.pow(10, la + (lb - la) * i / (n - 1))); return o; },
    /* complementary error function, fractional error < 1.2e-7 everywhere (good in the tails) */
    erfc: function (x) {
      var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
      var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
      return x >= 0 ? r : 2 - r;
    },
    /* Gaussian tail Q(x) = P(N(0,1) > x) */
    Q: function (x) { return 0.5 * M.erfc(x / Math.SQRT2); },
    /* inverse of Q: returns x such that Q(x) = p (Acklam's algorithm) */
    Qinv: function (p) {
      if (p <= 0) return Infinity; if (p >= 1) return -Infinity;
      var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
      var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
      var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
      var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
      var pp = 1 - p, x, qq, r;
      if (pp < 0.02425) { qq = Math.sqrt(-2 * Math.log(pp)); x = (((((c[0] * qq + c[1]) * qq + c[2]) * qq + c[3]) * qq + c[4]) * qq + c[5]) / ((((d[0] * qq + d[1]) * qq + d[2]) * qq + d[3]) * qq + 1); }
      else if (pp <= 1 - 0.02425) { qq = pp - 0.5; r = qq * qq; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * qq / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
      else { qq = Math.sqrt(-2 * Math.log(1 - pp)); x = -(((((c[0] * qq + c[1]) * qq + c[2]) * qq + c[3]) * qq + c[4]) * qq + c[5]) / ((((d[0] * qq + d[1]) * qq + d[2]) * qq + d[3]) * qq + 1); }
      return x;
    },
    dB: function (x) { return 10 * Math.log10(x); },
    dB20: function (x) { return 20 * Math.log10(x); },
    undB: function (d) { return Math.pow(10, d / 10); },
    dBm: function (w) { return 10 * Math.log10(w / 1e-3); },
    fromdBm: function (d) { return 1e-3 * Math.pow(10, d / 10); },
    clamp: function (x, a, b) { return Math.max(a, Math.min(b, x)); },
    /* seeded RNG so demos are reproducible: r = M.rng(1); r() in [0,1); M.gauss(r) ~ N(0,1) */
    rng: function (seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; },
    gauss: function (r) { var u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); },
    /* linear interpolation on sorted xs */
    interp: function (xs, ys, x) {
      var n = xs.length; if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
      var lo = 0, hi = n - 1; while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (xs[mid] > x) hi = mid; else lo = mid; }
      var t = (x - xs[lo]) / (xs[hi] - xs[lo]); return ys[lo] + t * (ys[hi] - ys[lo]);
    },
    /* complex numbers as [re, im] */
    cadd: function (a, b) { return [a[0] + b[0], a[1] + b[1]]; },
    csub: function (a, b) { return [a[0] - b[0], a[1] - b[1]]; },
    cmul: function (a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; },
    cdiv: function (a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    cabs: function (a) { return Math.hypot(a[0], a[1]); },
    carg: function (a) { return Math.atan2(a[1], a[0]); },
    cexp: function (th) { return [Math.cos(th), Math.sin(th)]; },
    cexpz: function (z) { var e = Math.exp(z[0]); return [e * Math.cos(z[1]), e * Math.sin(z[1])]; },
    csqrt: function (a) { var r = Math.hypot(a[0], a[1]), th = Math.atan2(a[1], a[0]) / 2, s = Math.sqrt(r); return [s * Math.cos(th), s * Math.sin(th)]; }
  };

  /* ---------------- ticks ---------------- */
  function linTicks(lo, hi, n) {
    var span = hi - lo; if (!(span > 0)) return { v: [lo], dec: 0 };
    var raw = span / (n || 6), p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    var step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
    var v = [], t = Math.ceil(lo / step - 1e-9) * step;
    for (; t <= hi + step * 1e-9; t += step) v.push(Math.abs(t) < step * 1e-9 ? 0 : t);
    return { v: v, dec: Math.max(0, -Math.floor(Math.log10(step) + 1e-9)), step: step };
  }
  function linLabel(t, dec, step) {
    var a = Math.abs(t);
    if (a !== 0 && (a >= 1e5 || step < 1e-4)) return fmt(t, 3);
    return t.toFixed(dec).replace('-', '−');
  }
  function logTicks(lo, hi) {
    var a = Math.ceil(Math.log10(lo) - 1e-9), b = Math.floor(Math.log10(hi) + 1e-9), v = [];
    var span = Math.log10(hi / lo), skip = (b - a) > 9 ? 2 : 1;
    for (var e = a; e <= b; e++) v.push({ e: e, val: Math.pow(10, e), label: (e - a) % skip === 0 });
    if (span <= 2.3) {                       /* short axes also get 2x and 5x ticks */
      for (e = a - 1; e <= b; e++) [2, 5].forEach(function (m) { var x = m * Math.pow(10, e); if (x >= lo * (1 - 1e-9) && x <= hi * (1 + 1e-9)) v.push({ e: e, val: x, label: true, minor: true }); });
    }
    return v;
  }
  function logText(t) { return t.minor ? String(parseFloat(t.val.toPrecision(2))) : logLabel(t.e); }
  function logLabel(e) {
    if (e >= -3 && e <= 4) return String(parseFloat(Math.pow(10, e).toPrecision(1)));
    return '10' + sup(e);
  }
  function colorOf(c, i) {
    if (typeof c === 'string') return c;
    return 'var(--s' + ((((c || (i + 1)) - 1) % 8) + 1) + ')';
  }

  /* ============================================================
     plot(host, opts)
     opts = {
       title, w, h, legend (default true when >= 2 named series),
       x: { label, min, max, log, fmt },   y: { label, min, max, log, fmt, tickMax (no ticks above it: room for labels) },
       series: [{ name, pts: [[x,y],...], color: 1..8 | css, dash, width, opacity,
                  area, points, line: false, hover: false }],
       marks: [ { v: x, label }, { h: y, label }, { pt: [x,y], label, color },
                { text: 'str', at: [x,y], anchor }, { band: [x0,x1], label }, { hband: [y0,y1], label },
                { dim: [x1,x2], y, label, color } (dimension arrow, e.g. a length), { vdim: [y1,y2], x, label } ],
       draw: function (ctx) {}   // ctx = { g, sx, sy, S, W, H, box } for custom SVG overlays
     }
     NaN / non-finite points break the line.
     ============================================================ */
  /* SVG text with Unicode superscripts (10¹⁶, cm⁻³): the page font lacks some of them, so a fallback font draws them
     small and misplaced. Rewrite each run as a raised <tspan> of ordinary characters in the page font. */
  var UNSUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−', '⁺': '+', 'ⁿ': 'n' };
  // labels may also write a subscript as x_y or x_{abc} (plain text cannot hold maths): drawn as a lowered run
  // and an exponent as x^2, x^{-3} or e^(−jφ)
  var SCRIPT = /([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+)|(?<=[A-Za-zα-ωΑ-Ωµ0-9′')\]|])_(\{[^{}]*\}|[A-Za-z0-9α-ωΑ-Ω]+)|(?<=[A-Za-zα-ωΑ-Ω0-9)\]])\^(\{[^{}]*\}|\([^()]*\)|[−+-]?[A-Za-z0-9α-ωΑ-Ω.]+)/g;
  function piece(m) {
    if (m[1]) return { up: true, t: m[1].split('').map(function (c) { return UNSUP[c]; }).join('') };
    if (m[2]) return { up: false, t: m[2].replace(/^\{|\}$/g, '') };
    return { up: true, t: m[3].replace(/^[{(]|[})]$/g, '') };      // e^(−jφ): the brackets only delimit the exponent
  }
  // build the pieces of one text: plain runs, and raised / lowered runs (an exponent may hold a subscript: e^(−α_p L))
  function scripted(t, svg) {
    var f = document.createDocumentFragment(), k = 0, m, re = new RegExp(SCRIPT.source, 'g'), hit = false;
    while ((m = re.exec(t))) {
      hit = true; if (m.index > k) f.appendChild(document.createTextNode(t.slice(k, m.index)));
      var p = piece(m), e;
      if (svg) { e = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); e.setAttribute('baseline-shift', p.up ? 'super' : 'sub'); e.setAttribute('font-size', '72%'); }
      else { e = document.createElement(p.up ? 'sup' : 'sub'); e.className = 'usup'; }
      var inner = p.up && /_|\^/.test(p.t) ? scripted(p.t, svg) : null;
      if (inner) e.appendChild(inner); else e.textContent = p.t;
      f.appendChild(e); k = m.index + m[0].length;
    }
    if (!hit) return null;
    if (k < t.length) f.appendChild(document.createTextNode(t.slice(k)));
    return f;
  }
  /* roots: "√(a + b)" or "√x" written as plain text (figures, plots, demo notes, captions) gets a bar over the radicand,
     like a printed square root: √ then the radicand under an overline, the brackets dropped. Runs before the
     sub/superscript pass, so the radicand's own scripts are still set afterwards. */
  function rootParts(t) {
    var out = [], i = 0, k;
    while ((k = t.indexOf('√', i)) >= 0) {
      var j = k + 1, rad = null, next = j;
      if (t.charAt(j) === '(') {
        for (var e = j, dp = 0; e < t.length; e++) { var c = t.charAt(e); if (c === '(') dp++; else if (c === ')' && --dp === 0) break; }
        if (e < t.length) { rad = t.slice(j + 1, e); next = e + 1; }
      } else {
        var m = /^[−-]?[0-9A-Za-zα-ωΑ-Ωπ.₀-₉⁰-⁹ₓᵢⱼₙₘ]+/.exec(t.slice(j)); if (m) { rad = m[0]; next = j + m[0].length; }
      }
      if (rad === null) { out.push({ s: t.slice(i, k + 1) }); i = k + 1; continue; }
      out.push({ s: t.slice(i, k + 1) }); out.push({ r: rad }); i = next;
    }
    out.push({ s: t.slice(i) }); return out;
  }
  // a root whose brackets span child elements, e.g. "√(I − I<sub>th</sub>)" or SVG "√(E − E<tspan>c</tspan><tspan>)":
  // wrap everything between the brackets in one radicand element (the brackets dropped), so it gets one bar
  function spanRoots(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var i = n.nodeValue.indexOf('√('); if (i < 0) return 2;
      var p = n.parentNode; if (!p || p.closest('script, style, output, code, .katex, .rt-r')) return 2;
      var t = n.nodeValue.slice(i + 1), d = 0; for (var k = 0; k < t.length; k++) { if (t[k] === '(') d++; else if (t[k] === ')' && --d === 0) return 2; }
      return 1; } }), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(function (n) {
      var v = n.nodeValue, i = v.indexOf('√('), svg = !!n.parentNode.closest('svg');
      var r = svg ? document.createElementNS('http://www.w3.org/2000/svg', 'tspan') : document.createElement('span');
      r.setAttribute('class', 'rt-r');
      var head = document.createTextNode(v.slice(i + 2)); n.nodeValue = v.slice(0, i + 1);
      n.parentNode.insertBefore(r, n.nextSibling); r.appendChild(head);
      var depth = 1 + (head.nodeValue.split('(').length - 1) - (head.nodeValue.split(')').length - 1), cur = r.nextSibling;
      while (cur && depth > 0) {
        var next = cur.nextSibling, txt = cur.textContent;
        var close = -1, d = depth; for (var k = 0; k < txt.length; k++) { if (txt[k] === '(') d++; else if (txt[k] === ')' && --d === 0) { close = k; break; } }
        if (close < 0) { r.appendChild(cur); depth = d; cur = next; continue; }
        if (cur.nodeType === 3) { r.appendChild(document.createTextNode(txt.slice(0, close))); cur.nodeValue = txt.slice(close + 1); }
        else {   // the closing bracket sits inside an element (e.g. a tspan "<tspan dy=-3>)</tspan>"): keep the element, drop the bracket
          var tw = document.createTreeWalker(cur, NodeFilter.SHOW_TEXT), tn, seen = 0;
          while ((tn = tw.nextNode())) { if (seen + tn.nodeValue.length > close) { var at = close - seen; tn.nodeValue = (tn.nodeValue.slice(0, at) + tn.nodeValue.slice(at + 1)) || '\u200b'; break; } seen += tn.nodeValue.length; }
          if (cur.textContent.length) { r.parentNode.insertBefore(cur, r.nextSibling); }
        }
        depth = 0;
      }
    });
  }
  function roots(root) {
    if (!root || !root.querySelectorAll) return;
    spanRoots(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      if (n.nodeValue.indexOf('√') < 0) return 2;
      var p = n.parentNode; if (!p || p.closest('script, style, output, code, .katex, .rt-r, option, textarea')) return 2;
      if (p.closest('svg') && !/^(text|tspan)$/i.test(p.nodeName)) return 2;
      return 1; } }), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(function (n) {
      var parts = rootParts(n.nodeValue); if (parts.length < 3) return;
      var svg = !!n.parentNode.closest('svg'), f = document.createDocumentFragment();
      parts.forEach(function (q) {
        if (q.s != null) { if (q.s) f.appendChild(document.createTextNode(q.s)); return; }
        var r = svg ? document.createElementNS('http://www.w3.org/2000/svg', 'tspan') : document.createElement('span');
        if (svg) r.setAttribute('class', 'rt-r'); else r.className = 'rt-r';
        r.textContent = q.r; f.appendChild(r);
      });
      n.parentNode.replaceChild(f, n);
    });
  }
  // in SVG the bar is one line over the radicand's characters (text-decoration would break at raised scripts)
  function rootBars(root) {
    if (!root || !root.querySelectorAll) return;
    Array.prototype.forEach.call(root.querySelectorAll('tspan.rt-r'), function (r) {
      var txt = r.closest('text'); if (!txt || !txt.parentNode) return;
      var n = 0; try { n = r.getNumberOfChars(); } catch (e) { return; } if (!n) return;
      var x0 = Infinity, x1 = -Infinity, top = Infinity;
      for (var i = 0; i < n; i++) { var b; try { b = r.getExtentOfChar(i); } catch (e) { return; } x0 = Math.min(x0, b.x); x1 = Math.max(x1, b.x + b.width); top = Math.min(top, b.y); }
      if (!isFinite(x0)) return;
      var ln = r.__bar; if (!ln) { ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln.setAttribute('class', 'rt-bar'); r.__bar = ln; txt.parentNode.insertBefore(ln, txt.nextSibling); }
      var y = top + 1.5, fs = parseFloat(getComputedStyle(txt).fontSize) || 12;
      ln.setAttribute('x1', x0 - 0.6); ln.setAttribute('x2', x1 + 0.3); ln.setAttribute('y1', y); ln.setAttribute('y2', y);
      ln.setAttribute('stroke', getComputedStyle(txt).fill || 'currentColor'); ln.setAttribute('stroke-width', Math.max(0.7, fs / 16));
      if (txt.getAttribute('transform')) ln.setAttribute('transform', txt.getAttribute('transform'));
    });
  }
  function svgSup(root) {
    if (!root || !root.querySelectorAll) return;
    roots(root);
    Array.prototype.forEach.call(root.querySelectorAll('text, tspan'), function (el) {
      Array.prototype.slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]|_|\^/.test(n.nodeValue)) return;
        var f = scripted(n.nodeValue, true); if (f) el.replaceChild(f, n);
      });
    });
    rootBars(root);
  }
  function htmlScripts(root) {
    if (!root || !root.querySelectorAll) return;
    roots(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      return /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]|_|\^/.test(n.nodeValue) && !n.parentNode.closest('svg, option, output, script, style, sub, sup, .katex') ? 1 : 2; } }), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(function (n) { var f = scripted(n.nodeValue, false); if (f) n.parentNode.replaceChild(f, n); });
  }

  function plot(host, o) {
    host = $(host); if (!host) return;
    host.classList.add('plot'); host.innerHTML = '';
    var W = o.w || 640, Ht = o.h || 340;
    var X = o.x || {}, Y = o.y || {};
    var mg = { l: o.ml || 64, r: o.mr || 18, t: o.mt || 12, b: 46 };
    var series = (o.series || []).filter(function (s) { return s && s.pts && s.pts.length; });

    function rng(ax, idx, pad) {
      var lo = ax.min, hi = ax.max;
      if (lo == null || hi == null) {
        var a = Infinity, b = -Infinity;
        series.forEach(function (s) { s.pts.forEach(function (p) { var v = p && p[idx]; if (v == null || !isFinite(v) || (ax.log && v <= 0)) return; if (v < a) a = v; if (v > b) b = v; }); });
        if (a === Infinity) { a = ax.log ? 1 : 0; b = ax.log ? 10 : 1; }
        if (ax.log) { if (lo == null) lo = Math.pow(10, Math.floor(Math.log10(a) + 1e-9)); if (hi == null) hi = Math.pow(10, Math.ceil(Math.log10(b) - 1e-9)); if (hi <= lo) hi = lo * 10; }
        else { var d = (b - a) * pad || (pad ? Math.abs(a) * 0.1 || 1 : 0); if (lo == null) lo = a - d; if (hi == null) hi = b + d; if (hi <= lo) hi = lo + 1; }
      }
      return [lo, hi];
    }
    var xr = rng(X, 0, 0), yr = rng(Y, 1, 0.07);
    var pw = W - mg.l - mg.r, ph = Ht - mg.t - mg.b;
    function mk(ax, r, len, inv) {
      var l0 = ax.log ? Math.log10(r[0]) : r[0], l1 = ax.log ? Math.log10(r[1]) : r[1];
      return function (v) {
        if (ax.log) { if (!(v > 0)) return NaN; v = Math.log10(v); }
        var t = (v - l0) / (l1 - l0); return inv ? (1 - t) * len : t * len;
      };
    }
    var sx0 = mk(X, xr, pw, false), sy0 = mk(Y, yr, ph, true);
    function sx(v) { return mg.l + sx0(v); }
    function sy(v) { return mg.t + sy0(v); }
    function invx(px) { var t = (px - mg.l) / pw; if (X.log) { var a = Math.log10(xr[0]), b = Math.log10(xr[1]); return Math.pow(10, a + t * (b - a)); } return xr[0] + t * (xr[1] - xr[0]); }

    if (o.title) H('div', 'plot-title', host, o.title);
    var named = series.filter(function (s) { return s.name; });
    if (o.legend !== false && named.length >= 2) {
      var lg = H('div', 'legend', host);
      named.forEach(function (s) {
        var i = series.indexOf(s), sp = H('span', '', lg);
        var ic = H('i', (s.line === false ? 'dot' : s.dash ? (/^[12](\.\d+)? /.test(s.dash) ? 'dash dots' : 'dash') : ''), sp);
        ic.style.color = colorOf(s.color, i); ic.style.borderColor = colorOf(s.color, i);
        H('span', 'lgt', sp).textContent = s.name;      // one inline run, so x_y / a² scripts stay inline
      });
    }
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Ht, role: 'img', 'aria-label': (o.title || '') + ' — ' + (Y.label || '') + ' versus ' + (X.label || '') }, host);
    var cid = 'pc' + (++uid);
    var cp = S('clipPath', { id: cid }, S('defs', null, svg));
    S('rect', { x: mg.l, y: mg.t, width: pw, height: ph }, cp);

    /* grid + ticks */
    var g = S('g', null, svg);
    if (X.log) {
      logTicks(xr[0], xr[1]).forEach(function (t) {
        var px = sx(t.val);
        S('line', { class: 'grid', x1: px, x2: px, y1: mg.t, y2: mg.t + ph }, g);
        if (t.label) S('text', { x: px, y: mg.t + ph + 16, 'text-anchor': 'middle' }, g).textContent = X.fmt ? X.fmt(t.val) : logText(t);
      });
    } else {
      var xt = linTicks(xr[0], xr[1], o.xticks || 7);
      xt.v.forEach(function (t) {
        var px = sx(t);
        S('line', { class: 'grid', x1: px, x2: px, y1: mg.t, y2: mg.t + ph }, g);
        S('text', { x: px, y: mg.t + ph + 16, 'text-anchor': 'middle' }, g).textContent = X.fmt ? X.fmt(t) : linLabel(t, xt.dec, xt.step);
      });
    }
    if (Y.log) {
      logTicks(yr[0], yr[1]).forEach(function (t) {
        if (Y.tickMax != null && t.val > Y.tickMax * 1.0001) return;          // room above the data for labels: no ticks there
        var py = sy(t.val);
        S('line', { class: 'grid', x1: mg.l, x2: mg.l + pw, y1: py, y2: py }, g);
        if (t.label) S('text', { x: mg.l - 7, y: py + 4, 'text-anchor': 'end' }, g).textContent = Y.fmt ? Y.fmt(t.val) : logText(t);
      });
    } else {
      var yt = linTicks(yr[0], yr[1], o.yticks || 6);
      yt.v.forEach(function (t) {
        if (Y.tickMax != null && t > Y.tickMax + 1e-9) return;
        var py = sy(t);
        S('line', { class: 'grid', x1: mg.l, x2: mg.l + pw, y1: py, y2: py }, g);
        S('text', { x: mg.l - 7, y: py + 4, 'text-anchor': 'end' }, g).textContent = Y.fmt ? Y.fmt(t) : linLabel(t, yt.dec, yt.step);
      });
    }
    S('path', { class: 'frame', d: 'M' + mg.l + ' ' + mg.t + 'V' + (mg.t + ph) + 'H' + (mg.l + pw) }, svg);
    if (X.label) S('text', { class: 'axis-label', x: mg.l + pw / 2, y: Ht - 8, 'text-anchor': 'middle' }, svg).textContent = X.label;
    if (Y.label) S('text', { class: 'axis-label', transform: 'translate(14,' + (mg.t + ph / 2) + ') rotate(-90)', 'text-anchor': 'middle' }, svg).textContent = Y.label;

    var gd = S('g', { 'clip-path': 'url(#' + cid + ')' }, svg);
    function cl(v) { return Math.max(-4000, Math.min(4000, v)); }

    /* bands first (under data) */
    (o.marks || []).forEach(function (mk) {
      if (mk.band) { var a = sx(mk.band[0]), b = sx(mk.band[1]); var r = S('rect', { class: 'band', x: Math.min(a, b), y: mg.t, width: Math.abs(b - a), height: ph }, gd); if (mk.color) { r.style.fill = colorOf(mk.color); } if (mk.label) S('text', { class: 'mark-text', x: (a + b) / 2, y: mg.t + 14, 'text-anchor': 'middle' }, svg).textContent = mk.label; }
      if (mk.hband) { var c = sy(mk.hband[0]), d = sy(mk.hband[1]); var r2 = S('rect', { class: 'band', x: mg.l, y: Math.min(c, d), width: pw, height: Math.abs(d - c) }, gd); if (mk.color) { r2.style.fill = colorOf(mk.color); } if (mk.label) S('text', { class: 'mark-text', x: mg.l + pw - 6, y: Math.min(c, d) + 14, 'text-anchor': 'end' }, svg).textContent = mk.label; }
    });

    /* series */
    series.forEach(function (s, i) {
      var col = colorOf(s.color, i), d = '', pen = false, first = null, last = null;
      for (var k = 0; k < s.pts.length; k++) {
        var p = s.pts[k], px = p ? sx(p[0]) : NaN, py = p ? sy(p[1]) : NaN;
        if (!isFinite(px) || !isFinite(py)) { pen = false; continue; }
        px = cl(px); py = cl(py);
        d += (pen ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); pen = true;
        if (!first) first = [px, py]; last = [px, py];
      }
      if (s.area && first) S('path', { d: d + 'L' + last[0].toFixed(1) + ' ' + (mg.t + ph) + 'L' + first[0].toFixed(1) + ' ' + (mg.t + ph) + 'Z', fill: col, opacity: 0.12, stroke: 'none' }, gd);
      if (s.line !== false && d) S('path', { d: d, fill: 'none', stroke: col, 'stroke-width': s.width || 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': s.dash ? (typeof s.dash === 'string' ? s.dash : '7 5') : null, opacity: s.opacity != null ? s.opacity : null }, gd);
      if (s.points) s.pts.forEach(function (p) { var px = sx(p[0]), py = sy(p[1]); if (isFinite(px) && isFinite(py)) S('circle', { cx: px, cy: py, r: s.r || 4, fill: col, stroke: 'var(--surface)', 'stroke-width': 2 }, gd); });
    });

    /* marks */
    (o.marks || []).forEach(function (mk) {
      var col = mk.color ? colorOf(mk.color) : null, e, t;
      if (mk.v != null) {
        var px = sx(mk.v); if (!isFinite(px) || px < mg.l - 1 || px > mg.l + pw + 1) return;
        e = S('line', { class: 'mark-line', x1: px, x2: px, y1: mg.t, y2: mg.t + ph, 'stroke-dasharray': mk.solid ? null : '4 4' }, svg); if (col) e.style.stroke = col;
        if (mk.label) { var right = px < mg.l + pw * 0.72; t = S('text', { class: 'mark-text', x: px + (right ? 5 : -5), y: mg.t + 13 + (mk.dy || 0), 'text-anchor': right ? 'start' : 'end' }, svg); t.textContent = mk.label; }
      }
      if (mk.h != null) {
        var py = sy(mk.h); if (!isFinite(py) || py < mg.t - 1 || py > mg.t + ph + 1) return;
        e = S('line', { class: 'mark-line', x1: mg.l, x2: mg.l + pw, y1: py, y2: py, 'stroke-dasharray': mk.solid ? null : '4 4' }, svg); if (col) e.style.stroke = col;
        if (mk.label) { t = S('text', { class: 'mark-text', x: mk.left ? mg.l + 6 : mg.l + pw - 6, y: py - 5, 'text-anchor': mk.left ? 'start' : 'end' }, svg); t.textContent = mk.label; }
      }
      if (mk.pt) {
        var ax = sx(mk.pt[0]), ay = sy(mk.pt[1]); if (!isFinite(ax) || !isFinite(ay)) return;
        S('circle', { cx: ax, cy: ay, r: 4.5, fill: col || 'var(--ink)', stroke: 'var(--surface)', 'stroke-width': 2 }, svg);
        if (mk.label) { var rt = mk.anchor ? mk.anchor === 'start' : ax < mg.l + pw * 0.7; t = S('text', { class: 'mark-text', x: ax + (rt ? 8 : -8) + (mk.dx || 0), y: ay - 7 + (mk.dy || 0), 'text-anchor': rt ? 'start' : 'end' }, svg); t.textContent = mk.label; }
      }
      // dimension arrow: { dim: [x1, x2], y: value, label: 'L_x = 35.7 µm' } (or { vdim: [y1, y2], x: value, label })
      if (mk.dim || mk.vdim) {
        var c2 = col || 'var(--ink)', ah = 6, hz = !!mk.dim;
        var p1 = hz ? [sx(mk.dim[0]), sy(mk.y)] : [sx(mk.x), sy(mk.vdim[0])], p2 = hz ? [sx(mk.dim[1]), sy(mk.y)] : [sx(mk.x), sy(mk.vdim[1])];
        if (![p1[0], p1[1], p2[0], p2[1]].every(isFinite)) return;
        S('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: c2, 'stroke-width': 1.4 }, svg);
        [[p1, p2], [p2, p1]].forEach(function (q) {
          var a = q[0], b = q[1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
          S('path', { d: 'M' + a[0] + ' ' + a[1] + ' l' + (ux * ah - uy * ah * 0.45) + ' ' + (uy * ah + ux * ah * 0.45) + ' l' + (uy * ah * 0.9) + ' ' + (-ux * ah * 0.9) + ' Z', fill: c2, stroke: 'none' }, svg);
        });
        if (mk.ends !== false) [p1, p2].forEach(function (q) { S('line', { x1: hz ? q[0] : q[0] - 5, y1: hz ? q[1] - 5 : q[1], x2: hz ? q[0] : q[0] + 5, y2: hz ? q[1] + 5 : q[1], stroke: c2, 'stroke-width': 1.2 }, svg); });
        if (mk.label) { t = S('text', { class: 'mark-text', x: hz ? (p1[0] + p2[0]) / 2 : p1[0] + 7, y: hz ? p1[1] - 6 + (mk.dy || 0) : (p1[1] + p2[1]) / 2 + 4, 'text-anchor': hz ? 'middle' : 'start' }, svg); t.textContent = mk.label; if (col) t.style.fill = col; t.style.fontWeight = 600; }
      }
      if (mk.text && mk.at) {
        t = S('text', { class: 'mark-text', x: sx(mk.at[0]), y: sy(mk.at[1]), 'text-anchor': mk.anchor || 'start' }, svg); t.textContent = mk.text;
        if (mk.bold) t.style.fontWeight = 650;
        if (col) t.style.fill = col;
      }
    });

    if (o.draw) { try { o.draw({ g: gd, svg: svg, sx: sx, sy: sy, S: S, W: W, H: Ht, box: { x: mg.l, y: mg.t, w: pw, h: ph } }); } catch (e) { console.error(e); } }

    /* hover layer */
    var hs = series.filter(function (s) { return s.name && s.hover !== false; });
    if (o.hover !== false && hs.length) {
      var tip = H('div', 'tip', host);
      var cross = S('line', { class: 'mark-line', y1: mg.t, y2: mg.t + ph, visibility: 'hidden' }, svg);
      var dots = hs.map(function (s) { return S('circle', { r: 4.5, fill: colorOf(s.color, series.indexOf(s)), stroke: 'var(--surface)', 'stroke-width': 2, visibility: 'hidden' }, svg); });
      var cover = S('rect', { x: mg.l, y: mg.t, width: pw, height: ph, fill: 'transparent' }, svg);
      var yAt = function (s, xv) {
        var p = s.pts, n = p.length, best = null, bd = Infinity;
        for (var k = 0; k < n - 1; k++) {
          var a = p[k], b = p[k + 1]; if (!a || !b || !isFinite(a[1]) || !isFinite(b[1])) continue;
          if ((a[0] <= xv && xv <= b[0]) || (b[0] <= xv && xv <= a[0])) { var t = b[0] === a[0] ? 0 : (xv - a[0]) / (b[0] - a[0]); return a[1] + t * (b[1] - a[1]); }
        }
        for (k = 0; k < n; k++) { if (!p[k] || !isFinite(p[k][1])) continue; var dd = Math.abs(p[k][0] - xv); if (dd < bd) { bd = dd; best = p[k][1]; } }
        return best;
      };
      var move = function (ev) {
        var r = svg.getBoundingClientRect(), k = W / r.width, px = (ev.clientX - r.left) * k;
        px = Math.max(mg.l, Math.min(mg.l + pw, px)); var xv = invx(px);
        cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
        var html = '<div class="tx">' + (X.short || X.label || 'x') + ' = ' + (X.fmt ? X.fmt(xv) : fmt(xv, 4)) + '</div>';
        hs.forEach(function (s, j) {
          var yv = yAt(s, xv), py = yv == null ? NaN : sy(yv);
          if (isFinite(py) && py >= mg.t - 2 && py <= mg.t + ph + 2) { dots[j].setAttribute('cx', px); dots[j].setAttribute('cy', py); dots[j].setAttribute('visibility', 'visible'); } else dots[j].setAttribute('visibility', 'hidden');
          html += '<div><i style="background:' + colorOf(s.color, series.indexOf(s)) + '"></i>' + s.name + '<b>' + (yv == null ? '–' : (s.fmt || Y.fmt || fmt)(yv, 4)) + '</b></div>';
        });
        tip.innerHTML = html; tip.style.display = 'block';
        var hr = host.getBoundingClientRect(), zz = (window.Course && Course.zoom) || 1, tx = (ev.clientX - hr.left) / zz + 14, ty = (ev.clientY - hr.top) / zz + 12;
        if (tx + tip.offsetWidth > hr.width / zz - 4) tx = (ev.clientX - hr.left) / zz - tip.offsetWidth - 14;
        tip.style.left = Math.max(0, tx) + 'px'; tip.style.top = ty + 'px';
      };
      var leave = function () { tip.style.display = 'none'; cross.setAttribute('visibility', 'hidden'); dots.forEach(function (d) { d.setAttribute('visibility', 'hidden'); }); };
      cover.addEventListener('pointermove', move); cover.addEventListener('pointerleave', leave);
    }
    svgSup(svg); htmlScripts(svg.parentNode);
    return { svg: svg, sx: sx, sy: sy };
  }

  /* ============================================================
     bars(host, opts) — vertical bars, stacked or floating (waterfall)
     opts = { title, w, h, y: { label, min, max, fmt },
              groups: [{ label: 'Laser\nout', value: '+13 dBm', segs: [{ from, to, color, name }] }],
              legend: [{ name, color }], connect: true (waterfall connectors),
              marks: [{ h: y, label }] }
     ============================================================ */
  function bars(host, o) {
    host = $(host); if (!host) return;
    host.classList.add('plot'); host.innerHTML = '';
    var W = o.w || 640, Ht = o.h || 340, Y = o.y || {}, G = o.groups || [];
    var mg = { l: o.ml || 64, r: 16, t: 22, b: o.mb || 54 }, pw = W - mg.l - mg.r, ph = Ht - mg.t - mg.b;
    var lo = Y.min, hi = Y.max, a = Infinity, b = -Infinity;
    G.forEach(function (g) { g.segs.forEach(function (s) { a = Math.min(a, s.from, s.to); b = Math.max(b, s.from, s.to); }); });
    if (lo == null) lo = a >= 0 ? 0 : a - (b - a) * 0.08; if (hi == null) hi = b + (b - a) * 0.1;
    function sy(v) { return mg.t + (1 - (v - lo) / (hi - lo)) * ph; }
    if (o.title) H('div', 'plot-title', host, o.title);
    if (o.legend) { var lg = H('div', 'legend', host); o.legend.forEach(function (l) { var sp = H('span', '', lg); var ic = H('i', 'dot', sp); ic.style.color = colorOf(l.color); H('span', 'lgt', sp).textContent = l.name; }); }
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Ht, role: 'img', 'aria-label': o.title || 'bar chart' }, host);
    var yt = linTicks(lo, hi, 6);
    yt.v.forEach(function (t) { var py = sy(t); S('line', { class: 'grid', x1: mg.l, x2: mg.l + pw, y1: py, y2: py }, svg); S('text', { x: mg.l - 7, y: py + 4, 'text-anchor': 'end' }, svg).textContent = Y.fmt ? Y.fmt(t) : linLabel(t, yt.dec, yt.step); });
    if (Y.label) S('text', { class: 'axis-label', transform: 'translate(14,' + (mg.t + ph / 2) + ') rotate(-90)', 'text-anchor': 'middle' }, svg).textContent = Y.label;
    var band = pw / Math.max(1, G.length), bw = Math.min(o.barWidth || 34, band * 0.62);
    var tip = H('div', 'tip', host), prevEnd = null;
    G.forEach(function (g, i) {
      var cx = mg.l + band * (i + 0.5), top = Infinity;
      g.segs.forEach(function (s) {
        var y0 = sy(Math.max(s.from, s.to)), y1 = sy(Math.min(s.from, s.to)), hgt = Math.max(1.5, y1 - y0);
        top = Math.min(top, y0);
        var r = S('rect', { x: cx - bw / 2, y: y0, width: bw, height: hgt, rx: 3, fill: colorOf(s.color || 1), stroke: 'var(--surface)', 'stroke-width': 2 }, svg);
        r.addEventListener('pointermove', function (ev) {
          tip.innerHTML = '<div class="tx">' + g.label.replace(/\n/g, ' ') + '</div><div>' + (s.name || '') + '<b>' + (s.tip || (Y.fmt || fmt)(s.to - s.from)) + '</b></div>';
          tip.style.display = 'block'; var hr = host.getBoundingClientRect(), zz = (window.Course && Course.zoom) || 1; tip.style.left = ((ev.clientX - hr.left) / zz + 12) + 'px'; tip.style.top = ((ev.clientY - hr.top) / zz + 10) + 'px';
        });
        r.addEventListener('pointerleave', function () { tip.style.display = 'none'; });
      });
      if (o.connect && prevEnd != null) { S('line', { class: 'mark-line', x1: cx - band + bw / 2, x2: cx - bw / 2, y1: sy(prevEnd), y2: sy(prevEnd), 'stroke-dasharray': '3 3' }, svg); }
      if (g.end != null) prevEnd = g.end; else if (g.segs.length) prevEnd = g.segs[g.segs.length - 1].to;
      if (g.value != null) S('text', { x: cx, y: top - 6, 'text-anchor': 'middle', style: 'fill:var(--ink);font-weight:600' }, svg).textContent = g.value;
      var lines = String(g.label).split('\n');
      lines.forEach(function (ln, k) { S('text', { x: cx, y: mg.t + ph + 16 + k * 13, 'text-anchor': 'middle' }, svg).textContent = ln; });
    });
    S('path', { class: 'frame', d: 'M' + mg.l + ' ' + mg.t + 'V' + (mg.t + ph) + 'H' + (mg.l + pw) }, svg);
    (o.marks || []).forEach(function (mk) { if (mk.h == null) return; var py = sy(mk.h); S('line', { class: 'mark-line', x1: mg.l, x2: mg.l + pw, y1: py, y2: py, 'stroke-dasharray': '4 4' }, svg); if (mk.label) S('text', { class: 'mark-text', x: mg.l + pw - 6, y: py - 5, 'text-anchor': 'end' }, svg).textContent = mk.label; });
    svgSup(svg); htmlScripts(svg.parentNode);
    return { svg: svg, sy: sy };
  }

  /* ============================================================
     demo(host, cfg) — sliders/selects on the left, plots on the right
     cfg = { title, plots: 1 | 2, controls: [
               { key, label, min, max, step, value, unit, log, fmt },        // slider
               { key, type: 'select', label, options: [[value, text]], value },
               { key, type: 'toggle', label, value } ],
             render: function (v, ui) { ui.plot(0, {...}); ui.readout([['Q', '12 300'], ...]);
                                        ui.badge('Critical coupling', 'good'); ui.note('html'); } }
     ui.slot(i) returns the i-th plot container for fully custom drawing.
     ui.shape([{ w, h, label, draw: function (S, svg) {} }, ...]) draws the device itself, above the plots, so that every slider is seen on a shape.
     ============================================================ */
  function demo(host, cfg) {
    host = $(host); if (!host) { console.error('Course.demo: host not found'); return; }
    host.classList.add('demo'); host.innerHTML = '';
    var head = H('div', 'demo-head', host);
    H('span', 'live', head, 'LIVE'); H('b', '', head, cfg.title || 'Demo');
    var badge = H('span', 'badge', head); badge.style.display = 'none';
    var body = H('div', 'demo-body', host);
    var ctl = H('div', 'demo-ctl', body), main = H('div', 'demo-main', body);
    var n = cfg.plots || 1, plots = H('div', 'demo-plots', main); plots.setAttribute('data-n', n);
    if (n >= 2 || cfg.layout === 'top') host.setAttribute('data-layout', 'top');
    function size(o) { if (n >= 2 && !o.w) { o.w = 440; o.h = o.h || 310; } return o; }
    var slots = []; for (var i = 0; i < n; i++) slots.push(H('div', '', plots));
    var read = H('div', 'demo-read', main), note = H('div', 'demo-note', main);
    var v = {}, pending = false, sh = null;
    var ui = {
      shape: function (list) { if (!sh) { sh = H('div', 'demo-shape', main); main.insertBefore(sh, plots); } sh.innerHTML = ''; list.forEach(function (p) { var g = S('svg', { viewBox: '0 0 ' + p.w + ' ' + p.h, role: 'img', 'aria-label': p.label }, sh); p.draw(S, g); svgSup(g); }); return sh; },
      plot: function (i, o) { if (typeof i === 'object') { o = i; i = 0; } return plot(slots[i], size(o)); },
      bars: function (i, o) { if (typeof i === 'object') { o = i; i = 0; } return bars(slots[i], size(o)); },
      slot: function (i) { return slots[i || 0]; },
      readout: function (list) { read.innerHTML = ''; (list || []).forEach(function (r) { var s = H('span', '', read); s.innerHTML = r[0] + '<b>' + r[1] + '</b>'; }); },
      note: function (html) { note.innerHTML = html || ''; },
      badge: function (text, kind) { if (!text) { badge.style.display = 'none'; return; } badge.style.display = ''; badge.textContent = text; badge.setAttribute('data-kind', kind || ''); }
    };
    function run() {
      pending = false;
      try { cfg.render(v, ui); htmlScripts(host); host.removeAttribute('data-error'); var old = host.querySelector('.demo-error'); if (old) old.remove(); }
      catch (e) { host.setAttribute('data-error', e.message); var d = host.querySelector('.demo-error') || H('div', 'demo-error', host); d.textContent = 'Demo error: ' + e.message; console.error(e); }
    }
    function kick() { if (!pending) { pending = true; requestAnimationFrame(run); } }
    (cfg.controls || []).forEach(function (c) {
      var box = H('div', 'ctl' + (c.type === 'toggle' ? ' toggle' : ''), ctl), lab = H('label', '', box);
      if (c.type === 'select') {
        H('span', 'ctl-name', lab).textContent = c.label; var sel = H('select', '', box);
        c.options.forEach(function (op) { var e = H('option', '', sel); e.value = op[0]; e.textContent = op[1]; });
        sel.value = c.value != null ? c.value : c.options[0][0]; v[c.key] = sel.value;
        sel.addEventListener('change', function () { v[c.key] = sel.value; kick(); });
      } else if (c.type === 'toggle') {
        var cb = H('input', '', lab); cb.type = 'checkbox'; cb.checked = !!c.value; lab.appendChild(document.createTextNode(' ' + c.label)); v[c.key] = cb.checked;
        cb.addEventListener('change', function () { v[c.key] = cb.checked; kick(); });
      } else {
        H('span', 'ctl-name', lab).textContent = c.label; var out = H('output', '', lab);
        var inp = H('input', '', box); inp.type = 'range';
        var show = function (val) { out.textContent = (c.fmt ? c.fmt(val) : fmt(val, 4)) + (c.unit ? ' ' + c.unit : ''); };
        if (c.log) {
          inp.min = 0; inp.max = 1000; inp.step = 1;
          var la = Math.log10(c.min), lb = Math.log10(c.max);
          inp.value = Math.round(1000 * (Math.log10(c.value) - la) / (lb - la));
          v[c.key] = c.value; show(c.value);
          inp.addEventListener('input', function () { v[c.key] = Math.pow(10, la + (lb - la) * inp.value / 1000); show(v[c.key]); kick(); });
        } else {
          inp.min = c.min; inp.max = c.max; inp.step = c.step || (c.max - c.min) / 200; inp.value = c.value;
          v[c.key] = +c.value; show(+c.value);
          inp.addEventListener('input', function () { v[c.key] = +inp.value; show(v[c.key]); kick(); });
        }
      }
    });
    if (!(cfg.controls || []).length) { ctl.style.display = 'none'; body.style.gridTemplateColumns = '1fr'; }
    run();
    htmlScripts(host.querySelector('.demo-ctl') || host);
    return ui;
  }

  window.Course = window.Course || {};
  window.Course.plot = plot; window.Course.bars = bars; window.Course.demo = demo; window.Course.roots = roots; window.Course.rootBars = rootBars;
  window.Course.svg = S; window.Course.math = M; window.Course.fmt = fmt; window.Course.eng = eng; window.Course.sup = sup; window.Course.svgSup = svgSup; window.Course.htmlScripts = htmlScripts;
})();
