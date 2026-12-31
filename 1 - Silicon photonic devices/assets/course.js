/* ============================================================
   course.js — page chrome for every page of the course:
   top bar + search, sidebar, chapter header/footer, numbering,
   KaTeX rendering, shared SVG markers/symbols, progress, theme.
   Load order in <head>: chapters.js, plot.js, course.js
   ============================================================ */
(function () {
  'use strict';
  var C = window.Course = window.Course || {};
  var DATA = window.COURSE;
  var me = document.currentScript;
  var ROOT = new URL('..', me.src).href;            // .../Course/
  var HOME = new URL(DATA.home || '..', ROOT).href; // folder that holds the notes and books (default: the folder that contains Course/)
  var KATEX = ROOT + 'assets/katex/';   // KaTeX 0.16.11 (MIT licence), local copy: the pages work without the internet

  function H(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function loadScript(src, ok, fail) { var s = document.createElement('script'); s.src = src + '?v=7ec0655f90'; s.onload = ok || null; s.onerror = fail || null; document.head.appendChild(s); }

  /* ---------- manifest helpers ---------- */
  var flat = [];
  DATA.parts.forEach(function (p) { p.chapters.forEach(function (c) { c.part = p; flat.push(c); }); });
  C.chapters = function () { return flat; };
  // the whole outline; in the online copy it also holds the chapters that are not published yet: number and title only, no page (c.soon)
  C.outline = function () { return !DATA.outline ? DATA.parts : DATA.outline.map(function (p) { return { id: p.id, title: p.title, blurb: p.blurb, chapters: p.chapters.map(function (c) { return C.chapter(c.id) || { id: c.id, title: c.title, lec: c.lec, lecN: c.lecN, soon: true }; }) }; }); };
  C.chapter = function (id) { for (var i = 0; i < flat.length; i++) if (flat[i].id === id) return flat[i]; return (DATA.external && DATA.external[id]) || null; };   // external: a chapter of the reference that is not part of this short course
  C.url = function (rel) { return ROOT + rel; };
  C.chUrl = function (c) { return (c.ext ? new URL(DATA.refRoot, ROOT).href : ROOT) + 'chapters/' + c.file; };
  /* lecture numbers: in a course every chapter is lecture n of that course */
  // a chapter of 2 h or more is taught as several lectures of about 1.5 h (tools/lectures.py): lec = its first, lecN = how many
  C.lecNum = function (c) { return c && c.lec ? (c.lecN > 1 ? c.lec + '–' + (c.lec + c.lecN - 1) : '' + c.lec) : ''; };
  C.lecWord = function (c) { return c && c.lecN > 1 ? 'Lectures ' : 'Lecture '; };
  C.lec = function (c) { return c && c.lec ? (DATA.lectures && !DATA.lecCourse ? C.lecWord(c) + C.lecNum(c) : 'Course ' + c.course + ' · ' + C.lecWord(c) + C.lecNum(c)) : ''; };
  C.tag = function (c) { return (c.lec && DATA.lectures ? C.lecWord(c) + C.lecNum(c) + ' · ' : '') + c.id; };
  C.fileName = function (c) { return 'Chapter ' + c.id + ' - ' + c.title.replace(/\//g, '-').replace(/:/g, ' -'); };   // same naming as tools/export/export.py
  C.downloads = function (c) { if (!DATA.downloads) return null; var n = C.fileName(c), e = function (s) { return s ? ROOT + s.split('/').map(encodeURIComponent).join('/') : null; };
    if (c.dl) return { notes: e(c.dl.notes), notesZip: e(c.dl.notesZip), slides: e(c.dl.slides), outline: e(c.dl.outline), slidesZip: e(c.dl.slidesZip), pptx: e(c.dl.pptx), vslides: e(c.dl.vslides), vpptx: e(c.dl.vpptx) };   // a chapter that brings its own files
    return { notes: e('Lecture notes/' + n + '.pdf'), notesZip: e('Lecture notes/' + n + '.zip'), slides: e('Slides/Slides - ' + n + ' - Presentation.pdf'), outline: e('Slides/Slides - ' + n + ' - Outline.pdf'), slidesZip: e('Slides/Slides - ' + n + '.zip') }; };
  C.homeUrl = function (rel) { return HOME + rel.split('/').map(encodeURIComponent).join('/'); };
  C.noteUrl = function (key) { var n = DATA.NOTES[key]; return n ? C.homeUrl(n[1]) : '#'; };
  C.bookUrl = function (key, page) { var b = DATA.BOOKS[key]; return b ? C.homeUrl(b[1]) + (page ? '#page=' + page : '') : '#'; };

  /* ---------- progress (per-browser convenience only) ---------- */
  var done = {};
  try { done = JSON.parse(localStorage.getItem('spc-done') || '{}') || {}; } catch (e) { done = {}; }
  C.isDone = function (id) { return !!done[id]; };
  C.setDone = function (id, v) { if (v) done[id] = 1; else delete done[id]; try { localStorage.setItem('spc-done', JSON.stringify(done)); } catch (e) { } };
  var ready = null;                                   // null = unknown (treat all as ready)
  /* section progress: {chapterId: {n: sections on the page, r: {sectionId: 1}}} */
  var secs = {}; try { secs = JSON.parse(localStorage.getItem('spc-secs') || '{}') || {}; } catch (e) { secs = {}; }
  C.secProgress = function (id) { var s = secs[id], n = s && s.n || 0, r = s ? Object.keys(s.r || {}).length : 0; if (C.isDone(id) && n && r < n) r = n; return { n: n, r: Math.min(r, n || r) }; };
  function saveSecs() { try { localStorage.setItem('spc-secs', JSON.stringify(secs)); } catch (e) { } }
  C.ring = function (id, size) {        /* grey: none read · amber arc: part read · green disc with a tick: all read */
    var p = C.secProgress(id), z = size || 16, w = Math.max(2, z / 7), rr = (z - w) / 2, L = 2 * Math.PI * rr, f = p.n ? p.r / p.n : (C.isDone(id) ? 1 : 0);
    var st = f >= 1 ? 'full' : f > 0 ? 'part' : 'none', tip = p.n ? p.r + ' of ' + p.n + ' sections read' : (f >= 1 ? 'done' : 'not started');
    return '<svg class="ring ' + st + '" width="' + z + '" height="' + z + '" viewBox="0 0 ' + z + ' ' + z + '" role="img" aria-label="' + tip + '"><title>' + tip + '</title>' +
      '<circle class="trk" cx="' + z / 2 + '" cy="' + z / 2 + '" r="' + rr + '" stroke-width="' + w + '"/>' +
      (st === 'part' ? '<circle class="arc" cx="' + z / 2 + '" cy="' + z / 2 + '" r="' + rr + '" stroke-width="' + w + '" stroke-dasharray="' + (f * L).toFixed(2) + ' ' + L.toFixed(2) + '" transform="rotate(-90 ' + z / 2 + ' ' + z / 2 + ')"/>' : '') +
      (st === 'full' ? '<circle class="disc" cx="' + z / 2 + '" cy="' + z / 2 + '" r="' + z / 2 + '"/><path class="tick" d="M' + z * .28 + ' ' + z * .52 + ' L' + z * .44 + ' ' + z * .67 + ' L' + z * .73 + ' ' + z * .35 + '" stroke-width="' + Math.max(1.5, z / 9) + '"/>' : '') + '</svg>';
  };
  C.isReady = function (id) { return !ready || ready.indexOf(id) >= 0; };

  /* ---------- theme ---------- */
  try { var thp = new URLSearchParams(location.search).get('theme'), th = thp || localStorage.getItem('spc-theme'); if (th) document.documentElement.setAttribute('data-theme', th); if (thp && DATA.hub) localStorage.setItem('spc-theme', thp); } catch (e) { }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var nx = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nx);
    try { localStorage.setItem('spc-theme', nx); } catch (e) { }
  }

  /* ---------- page zoom: one level for every chapter and lecture ----------
     Cmd/Ctrl + / − / 0 set the course's own zoom (CSS zoom on <html>), saved in localStorage, so it is the same on
     every page and in every open tab. CSS zoom does not change media queries, so the narrow layouts are switched by
     class (html.narrow ≤ 1000 px, html.w700, html.w560), measured in zoomed CSS pixels.                          */
  var ZOOMS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5];
  C.zoom = 1;
  function widthClasses() {
    var de = document.documentElement, w = window.innerWidth / C.zoom;
    de.classList.toggle('narrow', w <= 1000); de.classList.toggle('w900', w <= 900); de.classList.toggle('w760', w <= 760); de.classList.toggle('w700', w <= 700); de.classList.toggle('w560', w <= 560);
  }
  var zoomUI = function () { };
  function setZoom(z, save) {
    z = Math.round(Math.max(0.5, Math.min(2.5, +z || 1)) * 100) / 100;
    C.zoom = z; document.documentElement.style.zoom = z === 1 ? '' : String(z);
    document.documentElement.style.setProperty('--z', String(z));   /* vw/vh are scaled by CSS zoom: divide by --z */
    if (save) try { if (z === 1) localStorage.removeItem('spc-zoom'); else localStorage.setItem('spc-zoom', String(z)); } catch (e) { }
    widthClasses(); zoomUI(save);
  }
  function stepZoom(d) {
    var i = 0; while (i < ZOOMS.length - 1 && ZOOMS[i] < C.zoom - 1e-6) i++;
    if (d > 0) i = ZOOMS[i] > C.zoom + 1e-6 ? i : i + 1; else i = i - 1;
    setZoom(ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, i))], true);
  }
  try { setZoom(localStorage.getItem('spc-zoom') || 1, false); } catch (e) { widthClasses(); }
  window.addEventListener('resize', widthClasses);
  window.addEventListener('storage', function (e) { if (e.key === 'spc-zoom' || e.key === null) try { setZoom(localStorage.getItem('spc-zoom') || 1, false); } catch (x) { } });
  window.addEventListener('pageshow', function (e) { if (e.persisted) try { setZoom(localStorage.getItem('spc-zoom') || 1, false); } catch (x) { } });   /* back/forward cache */
  document.addEventListener('keydown', function (e) {
    if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
    if (e.key === '=' || e.key === '+') stepZoom(1);
    else if (e.key === '-' || e.key === '_') stepZoom(-1);
    else if (e.key === '0') setZoom(1, true);
    else return;
    e.preventDefault();
  });

  /* ---------- error surfacing (also read by tools/check.sh) ---------- */
  function report(msg) {
    var box = document.getElementById('js-errors') || (function () { var b = H('div', '', document.body); b.id = 'js-errors'; return b; })();
    box.textContent += (box.textContent ? '\n' : '') + msg;
  }
  window.addEventListener('error', function (ev) { if (ev.message) report(ev.message + (ev.lineno ? ' (line ' + ev.lineno + ')' : '')); });

  /* ---------- shared SVG defs: arrowheads + circuit symbols ---------- */
  function defs() {
    var mk = function (id, color) {
      return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 1.2 L10 5 L0 8.8 Z" style="fill:' + color + ';stroke:none"/></marker>';
    };
    var g = function (id, inner) { return '<g id="' + id + '">' + inner + '</g>'; };
    var html = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      mk('arr', 'var(--ink)') + mk('arr-opt', 'var(--c-opt)') + mk('arr-elec', 'var(--c-elec)') + mk('arr-heat', 'var(--c-heat)') + mk('arr-ctrl', 'var(--c-ctrl)') + mk('arr-mute', 'var(--ink-3)') +
      /* two-terminal symbols are horizontal, centred on (0,0), terminals at x = -30 and x = +30 */
      g('s-res', '<path d="M-30 0 H-18 l3 -7 l6 14 l6 -14 l6 14 l6 -14 l6 14 l3 -7 H30"/>') +
      g('s-cap', '<path d="M-30 0 H-4 M-4 -12 V12 M4 -12 V12 M4 0 H30"/>') +
      g('s-ind', '<path d="M-30 0 H-20 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 H30"/>') +
      g('s-diode', '<path d="M-30 0 H-8 M-8 -9 V9 L8 0 Z M8 -9 V9 M8 0 H30"/>') +
      g('s-pd', '<path d="M-30 0 H-8 M-8 -9 V9 L8 0 Z M8 -9 V9 M8 0 H30"/><path d="M-16 -26 l9 9 m-5 0 h5 v-5 M-5 -28 l9 9 m-5 0 h5 v-5"/>') +
      g('s-ld', '<path d="M-30 0 H-8 M-8 -9 V9 L8 0 Z M8 -9 V9 M8 0 H30"/><path d="M-4 -14 l9 -9 m-5 0 h5 v5 M7 -16 l9 -9 m-5 0 h5 v5"/>') +
      g('s-isrc', '<circle r="14"/><path d="M-30 0 H-14 M14 0 H30 M-7 0 H7 M2 -4 l5 4 l-5 4"/>') +
      g('s-vsrc', '<circle r="14"/><path d="M-30 0 H-14 M14 0 H30 M4 0 h6 M7 -3 v6 M-10 0 h6"/>') +
      g('s-vac', '<circle r="14"/><path d="M-30 0 H-14 M14 0 H30 M-8 0 q4 -9 8 0 q4 9 8 0"/>') +
      /* amplifier: input at (-34,0), output at (34,0) */
      g('s-amp', '<path d="M-22 -22 L22 0 L-22 22 Z M-34 0 H-22 M22 0 H34"/>') +
      /* ground: terminal at (0,0), drawn downward */
      g('s-gnd', '<path d="M0 0 V8 M-10 8 H10 M-6 12 H6 M-2 16 H2"/>') +
      /* NMOS: gate (-24,0), drain (12,-24), source (12,24) */
      g('s-nmos', '<path d="M-24 0 H-9 M-9 -10 V10 M-4 -13 V13 M-4 -8 H12 V-24 M-4 8 H12 V24 M3 5 l5 3 l-5 3"/>') +
      /* NPN: base (-24,0), collector (12,-24), emitter (12,24) */
      g('s-npn', '<path d="M-24 0 H-6 M-6 -12 V12 M-6 -5 L12 -16 V-24 M-6 5 L12 16 V24 M3 15 l9 1 l-5 -7"/>') +
      '<circle id="s-dot" r="2.8" style="fill:var(--ink);stroke:none"/>' +
      '</defs></svg>';
    document.body.insertAdjacentHTML('afterbegin', html);
  }

  /* the "All courses" page, one level above this folder; the theme goes along (browsers that keep separate storage per local file) */
  function hubUrl() { return new URL(DATA.hub, ROOT).href; }
  function themeNow() { return document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  if (DATA.hub) document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]'), here = document.body.getAttribute('data-page') === 'courses'; if (!a || a.target === '_blank') return;
    var u = a.href.split('#'), page = u[0].split('?')[0]; if (page === hubUrl() || (here && /\.html$/.test(page) && page.indexOf(new URL('.', hubUrl()).href) === 0)) a.href = page + '?theme=' + themeNow() + (u[1] ? '#' + u[1] : '');
  }, true);
  /* ---------- top bar + search ---------- */
  var searchLoaded = false;
  function topbar() {
    var bar = H('div', 'topbar', document.body);
    var mb = H('button', 'icon-btn', bar, '☰'); mb.id = 'menu-btn'; mb.title = 'Courses and chapters: hide / show  ( [ )';
    var narrow = function () { return document.documentElement.classList.contains('narrow'); };
    var pref = null; try { pref = localStorage.getItem('spc-nav'); } catch (e) { }
    if (pref === 'hidden') document.body.classList.add('nav-hidden');
    /* default (no choice made yet): show the list briefly, then slide it away; wait while the pointer is on it */
    var autoT = null;
    if (!pref && !narrow() && document.body.getAttribute('data-page') !== 'courses') {          // on All courses the list stays open
      var autoHide = function () {
        var sb = document.querySelector('.sidebar');
        if (sb && sb.matches(':hover')) { autoT = setTimeout(autoHide, 1500); return; }
        document.body.classList.add('nav-hidden');
      };
      autoT = setTimeout(autoHide, 3500);
    }
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add('nav-anim'); }); });
    function toggleNav() {
      if (narrow()) { document.body.classList.toggle('nav-open'); return; }
      clearTimeout(autoT);
      var h = document.body.classList.toggle('nav-hidden');
      try { localStorage.setItem('spc-nav', h ? 'hidden' : 'shown'); } catch (e) { }
    }
    mb.onclick = toggleNav;
    document.addEventListener('keydown', function (e) {
      if (e.key !== '[' || e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
      e.preventDefault(); toggleNav();
    });
    H('a', 'brand', bar, DATA.brand ? DATA.brand[0] + ' <small>' + DATA.brand[1] + '</small>' : 'Silicon Photonics <small>&amp; High-Speed Links</small>').href = ROOT + 'index.html';
    var sw = H('div', 'search', bar);
    var inp = H('input', '', sw); inp.type = 'search'; inp.placeholder = 'Search topics, equations, figures, terms…  ( / )'; inp.setAttribute('aria-label', 'Search the course');
    var panel = H('div', 'search-panel', sw), sel = -1, hits = [];
    function need(cb) { if (window.SEARCH) return cb(); if (searchLoaded) return; searchLoaded = true; loadScript(ROOT + 'assets/search-index.js', cb, function () { panel.innerHTML = '<div class="empty">Search index missing — run <code>node tools/build.mjs</code>.</div>'; panel.classList.add('open'); }); }
    function run() {
      var q = inp.value.trim().toLowerCase(); sel = -1;
      if (q.length < 2 || !window.SEARCH) { panel.classList.remove('open'); return; }
      var toks = q.split(/\s+/);
      hits = [];
      window.SEARCH.forEach(function (e) {
        var t = e.t.toLowerCase(), x = (e.x || '').toLowerCase(), score = 0;
        for (var i = 0; i < toks.length; i++) {
          var k = toks[i], a = t.indexOf(k);
          if (a >= 0) score += (a === 0 ? 12 : 8) + (t === k ? 10 : 0); else if (x.indexOf(k) >= 0) score += 2; else return;
        }
        score += { Chapter: 6, Term: 5, Section: 4, Equation: 3, Demo: 3, Figure: 2 }[e.k] || 0;
        hits.push([score, e]);
      });
      hits.sort(function (a, b) { return b[0] - a[0]; });
      hits = hits.slice(0, 40);
      panel.innerHTML = hits.length ? '' : '<div class="empty">No match for “' + esc(inp.value) + '”.</div>';
      hits.forEach(function (h) {
        var e = h[1], a = H('a', '', panel);
        a.href = e.u.indexOf('http') === 0 ? e.u : (e.h ? HOME + e.u.split('/').map(encodeURIComponent).join('/') : ROOT + e.u);
        if (e.h) a.target = '_blank';
        a.innerHTML = '<span class="kind">' + esc(e.k) + '</span><span>' + esc(e.t) + '<span class="ctx">' + esc(e.c || '') + '</span></span>';
      });
      panel.classList.add('open');
      /* keep the panel inside the window (narrow windows, course zoom) */
      var vw = window.innerWidth / C.zoom, sl = sw.getBoundingClientRect().left / C.zoom, pw = Math.min(620, vw - 24);
      panel.style.width = pw + 'px'; panel.style.left = Math.min(0, vw - 12 - pw - sl) + 'px';
    }
    inp.addEventListener('focus', function () { need(run); });
    inp.addEventListener('input', function () { need(run); });
    inp.addEventListener('keydown', function (ev) {
      var as = panel.querySelectorAll('a');
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); sel = Math.max(0, Math.min(as.length - 1, sel + (ev.key === 'ArrowDown' ? 1 : -1))); as.forEach(function (a, i) { a.classList.toggle('sel', i === sel); }); if (as[sel]) as[sel].scrollIntoView({ block: 'nearest' }); }
      else if (ev.key === 'Enter') { var a = as[Math.max(0, sel)]; if (a) { if (a.target) window.open(a.href, '_blank'); else location.href = a.href; } }
      else if (ev.key === 'Escape') { panel.classList.remove('open'); inp.blur(); }
    });
    document.addEventListener('click', function (ev) { if (!sw.contains(ev.target)) panel.classList.remove('open'); });
    document.addEventListener('keydown', function (ev) { if (ev.key === '/' && document.activeElement !== inp && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { ev.preventDefault(); inp.focus(); } });
    try { var q0 = new URLSearchParams(location.search).get('q'); if (q0) { inp.value = q0; need(run); } } catch (e) { }
    H('span', 'spacer', bar);
    var nav = H('nav', '', bar);
    var on = function (p) { return document.body.getAttribute('data-page') === p ? ' class="on" aria-current="page"' : ''; };
    nav.innerHTML = (DATA.hub ? '<a' + on('courses') + ' href="' + hubUrl() + '">All courses</a>' : '') + '<a href="' + ROOT + 'index.html">Course map</a><a' + on('atlas') + ' href="' + ROOT + 'atlas.html">Equation atlas</a><a' + on('glossary') + ' href="' + ROOT + 'glossary.html">Glossary</a>' + (DATA.noPlan ? '' : '<a href="' + ROOT + 'plan.html">Study paths</a>') + (DATA.publicCopy || DATA.hub ? '' : '<a href="' + ROOT + 'verification.html">Verification</a>');
    var zb = H('button', 'icon-btn zoom-ind', bar, ''); zb.title = 'Page zoom for every chapter: Cmd/Ctrl + and −. Click to reset to 100 %';
    zb.onclick = function () { setZoom(1, true); };
    var toast = H('div', 'zoom-toast', document.body), toastT = null;
    zoomUI = function (flash) {
      var pc = Math.round(C.zoom * 100) + '%'; zb.textContent = pc; zb.style.display = C.zoom === 1 ? 'none' : '';
      if (flash) { toast.textContent = 'Zoom ' + pc; toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove('show'); }, 1100); }
    };
    zoomUI(false);
    var tb = H('button', 'icon-btn', bar, '◐'); tb.title = 'Light / dark'; tb.onclick = toggleTheme;
  }

  /* ---------- sidebar ---------- */
  function sidebar(curId) {
    var sb = H('aside', 'sidebar', document.body);
    var cur = curId ? C.chapter(curId) : null;
    // switch course from any page: the reference (all courses) and each course
    if (DATA.courses && DATA.courses.length) {
      var cw = H('nav', 'course-switch', sb, '<div class="cs-head">Courses</div>'), all = document.body.getAttribute('data-page') === 'courses';
      DATA.courses.forEach(function (k) {
        var a = H(k.soon ? 'span' : 'a', 'cs-link' + (k.soon ? ' soon' : '') + (k.here && !all ? ' cur' : ''), cw, '<span>' + esc(k.title.replace(/^Reference: all courses in one$/, 'Reference · all courses')) + '</span><small>' + esc(k.sub) + '</small>');
        if (k.soon) a.title = 'Coming soon'; else a.href = C.url(k.url.split('/').map(encodeURIComponent).join('/'));
      });
    }
    if (DATA.hub) {          // the links of the top bar, which are hidden in a narrow window (css: .cs-pages)
      var pg = H('nav', 'course-switch cs-pages', sb, '<div class="cs-head">Pages</div>'), dp = document.body.getAttribute('data-page');
      [['courses', 'All courses', hubUrl()], ['index', 'Course map', ROOT + 'index.html'], ['atlas', 'Equation atlas', ROOT + 'atlas.html'], ['glossary', 'Glossary', ROOT + 'glossary.html']].forEach(function (k) { H('a', 'cs-link' + (dp === k[0] ? ' cur' : ''), pg, '<span>' + k[1] + '</span>').href = k[2]; });
    }
    C.outline().forEach(function (p) {
      var d = H('details', 'part', sb); if (!cur || cur.part.id === p.id || DATA.outline) d.open = true;
      var nd = p.chapters.filter(function (c) { return C.isDone(c.id); }).length;
      H('summary', '', d, '<span class="pid">' + p.id + '</span>' + esc(p.title) + '<span class="cnt">' + nd + '/' + p.chapters.length + '</span>');
      if (p.url && !DATA.courses) { var go = H('a', 'part-go', d, 'Open Course ' + p.id + ' on its own →'); go.href = C.url(p.url.split('/').map(encodeURIComponent).join('/')); }
      p.chapters.forEach(function (c) {
        var a = H(c.soon ? 'span' : 'a', 'ch-link' + (c.soon ? ' soon' : '') + (c.id === curId ? ' cur' : '') + (C.isDone(c.id) ? ' done' : ''), d, '<span class="cid' + (DATA.lectures && c.lec ? ' lecn' : '') + '">' + (DATA.lectures && c.lec ? C.lecNum(c) : c.id) + '</span><span>' + (DATA.lectures && c.lec ? '<small class="sid">' + c.id + '</small> ' : '') + esc(c.title) + '</span>');
        if (c.soon) { a.title = 'Coming soon'; return; }
        a.href = C.chUrl(c); a.setAttribute('data-ch', c.id);
        H('span', 'prog', a, C.ring(c.id, 15));
      });
    });
    var curEl = sb.querySelector('.cur'); if (curEl) curEl.scrollIntoView({ block: 'center' });
  }
  function markPlanned() {
    document.querySelectorAll('[data-ch]').forEach(function (a) { if (!C.isReady(a.getAttribute('data-ch'))) { a.classList.add('planned'); a.title = 'Planned — not written yet'; } });
  }

  /* ---------- chapter header / footer ---------- */
  function chapterChrome(ch) {
    var main = document.querySelector('main'); if (!main) return;
    var head = document.createElement('header'); head.className = 'ch-head';
    // one box, one row per purpose. Videos and audio are not here: they sit at the section they belong to (videos(), sectionButtons())
    var chip = function (href, text, extra) { return href ? '<a class="chip" href="' + href + '"' + (extra || ' target="_blank"') + '>' + text + '</a>' : ''; };
    var row = function (cls, name, html) { return '<div class="hr ' + cls + '"' + (html ? '' : ' hidden') + '><span class="hl">' + name + '</span><div class="hc">' + (html || '') + '</div></div>'; };
    var dl = C.downloads(ch) || {}, time = ch.mins ? '≈ ' + (ch.mins >= 60 ? (Math.round(ch.mins / 30) / 2) + ' h' : ch.mins + ' min') : '';
    // a lecture with videos: its slides are the videos' scenes; the older, text-based deck stays as one link (its other formats are in the Slides folder)
    var read = chip(dl.notes, 'Lecture notes (PDF)') + (dl.vslides ? chip(dl.vslides, 'Slides (PDF)') + chip(dl.vpptx, 'Animated slides (PowerPoint)', ' download') + chip(dl.slides, 'Detailed slides (PDF)')
      : chip(dl.slides, 'Slides (PDF)') + chip(dl.outline, 'Slide outline (PDF)') + chip(dl.pptx, 'PowerPoint', ' download'));
    var pre = (ch.pre || []).map(function (id) { var p = C.chapter(id); return p ? chip(C.chUrl(p), id + ' · ' + esc(p.title), ' ') : ''; }).join('');
    // the same chapter in its own course (from the reference) or in the reference (from a course)
    var other = '';
    if (ch.course && DATA.courses && DATA.courses[ch.course] && !DATA.courses[ch.course].here) {
      var cdir = DATA.courses[ch.course].url.replace(/index\.html$/, '');
      other = '<a href="' + C.url((cdir + 'chapters/' + ch.file).split('/').map(encodeURIComponent).join('/')) + '">Open in Course ' + ch.course + ' →</a>';
    } else if (DATA.refRoot) other = '<a href="' + new URL(DATA.refRoot, ROOT).href + 'chapters/' + ch.file + '">Open in the reference →</a>';
    head.innerHTML = '<div class="crumb">' + (ch.lec ? 'Course ' + ch.course + ' · ' + esc(ch.courseTitle || '') + ' · <b>' + C.lecWord(ch) + C.lecNum(ch) + ' of ' + ch.lecOf + '</b>' : '') + (ch.lec && ch.part.title === ch.courseTitle ? '' : (ch.lec ? ' · ' : '') + (DATA.partLabel || 'Part') + ' ' + ch.part.id + ' · ' + esc(ch.part.title)) + (time ? ' · ' + time : '') + (other ? ' · ' + other : '') + '</div><h1>' + (ch.lec ? '<span class="lec">' + C.lecWord(ch) + C.lecNum(ch) + '</span>' : '') + '<span class="cid">' + ch.id + '</span>' + esc(ch.title) + '</h1><p class="sub">' + esc(ch.sub) + '</p>' +
      '<div class="ch-box">' + row('read', 'Read', read) + row('pre', 'Before this', pre) + '</div>';
    main.insertBefore(head, main.firstChild);
    document.title = (ch.lec ? C.lecWord(ch) + C.lecNum(ch) + ' · ' : '') + ch.id + ' · ' + ch.title;

    var foot = document.createElement('footer');
    var html = '';
    if ((ch.notes || []).length || (ch.books || []).length) {
      html += '<section class="sec"><h2>Your notes and books on this</h2><div class="notes-block">';
      (ch.notes || []).forEach(function (k) { var n = DATA.NOTES[k]; if (n) html += '<a target="_blank" href="' + C.noteUrl(k) + '">' + esc(n[0]) + '<small>your earlier notes</small></a>'; });
      (ch.books || []).forEach(function (k) { var b = DATA.BOOKS[k]; if (b) html += '<a target="_blank" href="' + C.bookUrl(k) + '">' + esc(b[0]) + '<small>book on disk</small></a>'; });
      html += '</div></section>';
    }
    var i = flat.indexOf(ch), pv = flat[i - 1], nx = flat[i + 1];
    html += '<div class="pager">' + (pv ? '<a href="' + C.chUrl(pv) + '"><small>← Previous</small>' + C.tag(pv) + ' · ' + esc(pv.title) + '</a>' : '<span style="flex:1"></span>') +
      '<button class="done-btn' + (C.isDone(ch.id) ? ' on' : '') + '">' + (C.isDone(ch.id) ? '✓ Done' : 'Mark done') + '</button>' +
      (nx ? '<a class="next" href="' + C.chUrl(nx) + '"><small>Next →</small>' + C.tag(nx) + ' · ' + esc(nx.title) + '</a>' : '<span style="flex:1"></span>') + '</div>';
    foot.innerHTML = html; main.appendChild(foot);
    var btn = foot.querySelector('.done-btn');
    btn.onclick = function () { var v = !C.isDone(ch.id); if (C.markAll) C.markAll(v); else { C.setDone(ch.id, v); btn.classList.toggle('on', v); btn.textContent = v ? '✓ Done' : 'Mark done'; } };
  }

  /* ---------- numbering + anchors (tools/build.mjs relies on the same order) ---------- */
  function number(ch) {
    var id = ch ? ch.id : '';
    // the appendix (section.sec.appendix, after "Check yourself"): its h2 shows "A"; its equations and figures are numbered
    // A1, A2, … (data-num, written by tools/appendix.py) and the main text's numbers run 1, 2, … without it
    var inApp = function (el) { return !!(el.closest && el.closest('section.appendix')); };
    var seq = function () { var m = 0, a = 0; return function (el) { var k = inApp(el) ? 'A' + (++a) : (++m); return el.getAttribute('data-num') || k; }; };
    var skip = 0;
    document.querySelectorAll('main section.sec').forEach(function (s, i) {
      if (!s.id) s.id = 's' + (i + 1);
      var app = s.classList.contains('appendix'), sub = !app && inApp(s); if (app || sub) skip++;
      var h = s.querySelector(':scope > h2'); if (h && !h.querySelector('.n') && !sub) h.insertAdjacentHTML('afterbegin', '<span class="n">' + (app ? 'A' : (i + 1 - skip)) + '</span>');
    });
    var eqNum = seq();
    document.querySelectorAll('main .eq').forEach(function (e, i) {
      var num = eqNum(e, i);            // merged pages carry their number (one sequence with the derivation)
      e.id = e.id || 'eq-' + num;
      if (id) H('span', 'tag', e, '(' + id + '.' + num + ')');
      if (e.getAttribute('data-src')) {
        var cites = (e.getAttribute('data-cite') || '').split(',').filter(Boolean);
        // the source number first, then where in it (chapter, section, equation, page): "[9] Coldren et al., Eqs. (6.74)–(6.75), p. 362"
        H('div', 'src', e, (cites.length ? '[' + cites.map(function (n) { return '<a class="cite" href="#src-' + n + '">' + n + '</a>'; }).join(', ') + '] ' : '') + esc(e.getAttribute('data-src')));
      }
    });
    var figNum = seq();
    document.querySelectorAll('main figure.fig, main figure.figp').forEach(function (f, i) {
      var num = figNum(f, i);
      f.id = f.id || 'fig-' + num;
      var cap = f.querySelector('figcaption'); if (cap && id) cap.insertAdjacentHTML('afterbegin', '<b class="fn">Fig ' + id + '.' + num + '</b>');
    });
    document.querySelectorAll('main .demo').forEach(function (d, i) { d.id = d.id || 'demo-' + (i + 1); });
    /* resolve book / note / chapter shorthand links */
    document.querySelectorAll('a[data-book]').forEach(function (a) { a.href = C.bookUrl(a.getAttribute('data-book'), a.getAttribute('data-page')); a.target = '_blank'; });
    document.querySelectorAll('a[data-note]').forEach(function (a) { a.href = C.noteUrl(a.getAttribute('data-note')); a.target = '_blank'; });
    document.querySelectorAll('a[data-ch-link]').forEach(function (a) { var id = a.getAttribute('data-ch-link'), c = C.chapter(id); if (!c && DATA.soon && DATA.soon[id]) { a.className = 'soon'; a.title = 'This chapter is not online yet'; a.textContent = (a.textContent.trim() || id + ' ' + DATA.soon[id]) + ' (coming soon)'; } if (c) { a.href = C.chUrl(c) + (a.getAttribute('data-hash') || ''); if (!a.textContent.trim()) a.textContent = c.id + ' ' + c.title; } });
  }

  /* ---------- KaTeX ---------- */
  var MATH_OPTS = null;
  C.renderMath = function (el) { if (MATH_OPTS && window.renderMathInElement) { window.renderMathInElement(el, MATH_OPTS); return true; } return false; };
  /* A display equation wider than the page: in a step-by-step derivation ("(i) label:& equation" rows) each label
     moves onto its own line above its equation; anything still too wide is scaled down a little (never below 72 %). */
  function fitMath() {
    document.querySelectorAll('main .katex-display').forEach(function (el) {
      if (el.closest('.deriv')) { el.style.fontSize = ''; return; }      // derivation rows keep the normal size (one size for every row)
      var w = el.clientWidth; if (!w) return;          // .katex-display is a block that scrolls sideways when too wide
      if (el.scrollWidth <= w + 1) return;
      var an = el.querySelector('annotation[encoding="application/x-tex"]'), tex = an ? an.textContent : '';
      if (!el.getAttribute('data-stacked') && /\\begin\{aligned\}/.test(tex) && /\\text\{[^}]*\}[^&\\]*&/.test(tex)) {
        var t2 = tex.replace(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g, function (m, body) {
          var rows = body.split(/\\\\(?:\[[^\]]*\])?/);
          return '\\begin{aligned}' + rows.map(function (r) {
            var k = /^(\s*\\text\{[\s\S]*?\}[^&]*)&([\s\S]*)$/.exec(r);
            return k ? '&' + k[1] + '\\\\[1pt] &\\qquad ' + k[2] : r;
          }).join('\\\\[6pt]') + '\\end{aligned}';
        });
        try {
          var tmp = document.createElement('span');
          window.katex.render(t2, tmp, { displayMode: true, throwOnError: false, strict: false, macros: Object.assign({}, MATH_OPTS.macros) });
          var nw = tmp.firstChild; nw.setAttribute('data-stacked', '1'); el.replaceWith(nw); el = nw;
        } catch (e) { }
      }
      if (el.scrollWidth > el.clientWidth + 1) el.style.fontSize = Math.max(72, Math.floor(100 * el.clientWidth / el.scrollWidth)) + '%';
    });
  }
  /* Unicode superscripts typed in the text (10¹⁸ cm⁻³) are not all in the page font: the minus comes from a fallback
     font, small and misplaced. Show each run as an ordinary <sup> in the page font. Not inside maths, SVG or form fields. */
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−', '⁺': '+', 'ⁿ': 'n' };
  function supers(root) {
    var re = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+/g, walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      return /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]/.test(n.nodeValue) && !(n.parentNode.closest && n.parentNode.closest('.katex, svg, script, style, textarea, input, sup, .no-tex, .legend, output')) && !/flex/.test(getComputedStyle(n.parentNode).display) ? 1 : 2; } }), list = [];
    while (walk.nextNode()) list.push(walk.currentNode);
    list.forEach(function (n) {
      var f = document.createDocumentFragment(), t = n.nodeValue, k = 0; re.lastIndex = 0;
      t.replace(re, function (m, at) { f.appendChild(document.createTextNode(t.slice(k, at))); var s = document.createElement('sup'); s.className = 'usup';
        s.textContent = m.split('').map(function (c) { return SUP[c]; }).join(''); f.appendChild(s); k = at + m.length; });
      f.appendChild(document.createTextNode(t.slice(k))); n.parentNode.replaceChild(f, n);
    });
  }
  function math() {
    var link = document.createElement('link'); link.rel = 'stylesheet'; link.href = KATEX + 'katex.min.css'; document.head.appendChild(link);
    loadScript(KATEX + 'katex.min.js', function () {
      loadScript(KATEX + 'contrib/auto-render.min.js', function () {
        MATH_OPTS = {
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }],
          throwOnError: false, strict: false, ignoredClasses: ['demo', 'plot', 'no-tex', 'topbar', 'sidebar'],
          macros: { '\\phi': '\\varphi', '\\dd': '\\mathrm{d}', '\\um': '\\,\\mu\\mathrm{m}', '\\neff': 'n_{\\mathrm{eff}}', '\\ng': 'n_{g}', '\\un': '\\,\\mathrm{#1}', '\\e': '\\times 10^{#1}', '\\avg': '\\langle #1 \\rangle', '\\Vpi': 'V_{\\pi}' }
        };
        window.renderMathInElement(document.body, MATH_OPTS);
        if (window.Course.roots) Course.roots(document.querySelector('main') || document.body); supers(document.querySelector('main') || document.body); if (window.Course.svgSup) document.querySelectorAll('main svg.sch').forEach(Course.svgSup); if (window.Course.htmlScripts) document.querySelectorAll('main .eq > .src, main .eqp > .src').forEach(Course.htmlScripts); fitMath(); if (document.fonts && Course.rootBars) document.fonts.ready.then(function () { Course.rootBars(document.querySelector('main')); }); var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(fitMath, 250); });
        document.dispatchEvent(new Event('math-ready'));
        var bad = document.querySelectorAll('.katex-error').length;
        if (bad) report(bad + ' TeX error(s) on this page — look for red source text.');
        document.documentElement.setAttribute('data-math', 'done');
        try { if (new URLSearchParams(location.search).get('lint')) setTimeout(lint, 400); } catch (e) { }
        if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
      }, function () { report('Could not load KaTeX auto-render (offline?)'); });
    }, function () { report('Could not load KaTeX: the folder assets/katex is missing.'); });
  }


  /* ---------- layout lint (page.html?lint=1; read by tools/check.sh --lint) ----------
     Finds what makes a figure hard to read: text clipped by the figure edge, text on top of text,
     strokes running through text, equations or tables wider than the column.                    */
  function lint() {
    var out = [];
    function box(el) { var r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }
    function say(where, msg) { var m = where + ': ' + msg; if (out.indexOf(m) < 0) out.push(m); }
    document.querySelectorAll('main svg').forEach(function (svg, si) {
      var host = svg.closest('figure, .demo, .bigpic'), isPlot = !!svg.closest('.plot');
      var where = (host && host.id ? '#' + host.id : 'svg ' + (si + 1)) + (isPlot ? ' (plot)' : '');
      var sr = box(svg); if (sr.w < 8 || sr.h < 8) return;
      var texts = [];
      svg.querySelectorAll('text').forEach(function (t) {
        var s = t.textContent.replace(/\s+/g, ' ').trim(); if (!s) return;
        var cs = getComputedStyle(t); if (cs.visibility === 'hidden' || cs.display === 'none') return;
        var r = box(t); if (r.w < 1) return; texts.push({ s: s.slice(0, 36), r: r });
      });
      texts.forEach(function (t) {
        var ex = isPlot ? 18 : 2, ey = isPlot ? 10 : 4;   /* plots let tick labels overhang a little */
        if (t.r.l < sr.l - ex || t.r.r > sr.r + ex || t.r.t < sr.t - ey || t.r.b > sr.b + ey) say(where, 'text "' + t.s + '" is cut off by the edge of the figure');
      });
      for (var i = 0; i < texts.length; i++) for (var j = i + 1; j < texts.length; j++) {
        var a = texts[i].r, b = texts[j].r, ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
        if (ox > 2.5 && oy > 0.4 * Math.min(a.h, b.h)) say(where, 'text "' + texts[i].s + '" overlaps text "' + texts[j].s + '"');
      }
      if (isPlot) return;
      var inner = texts.map(function (t) { return { s: t.s, l: t.r.l + 2.5, r: t.r.r - 2.5, t: t.r.t + 0.3 * t.r.h, b: t.r.b - 0.26 * t.r.h }; });
      svg.querySelectorAll('line, path, polyline, polygon, rect, circle, ellipse').forEach(function (g) {
        if (g.closest('defs, marker, clipPath') || g.classList.contains('rt-bar')) return;   // a root bar sits inside its own text on purpose
        var cs = getComputedStyle(g); if (cs.stroke === 'none' || parseFloat(cs.strokeWidth) === 0 || cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.35) return;
        var len = 0; try { len = g.getTotalLength(); } catch (e) { return; } if (!len) return;
        var m = g.getScreenCTM(); if (!m) return; var step = Math.max(1.5, len / 500), hit = {};
        for (var d = 0; d <= len; d += step) {
          var p = g.getPointAtLength(d), X = m.a * p.x + m.c * p.y + m.e, Y = m.b * p.x + m.d * p.y + m.f;
          for (var k = 0; k < inner.length; k++) { var q = inner[k]; if (!hit[k] && X > q.l && X < q.r && Y > q.t && Y < q.b) { hit[k] = 1; say(where, 'a ' + g.tagName + ' line runs through text "' + q.s + '"'); } }
        }
      });
    });
    document.querySelectorAll('main .eq').forEach(function (e) { if (e.scrollWidth > e.clientWidth + 6) say('#' + e.id, 'equation "' + (e.getAttribute('data-label') || '') + '" is wider than its card (break it over two lines)'); });
    document.querySelectorAll('main .tbl-wrap').forEach(function (e, i) { if (e.scrollWidth > e.clientWidth + 6) say('table ' + (i + 1), 'table is wider than the column'); });
    document.querySelectorAll('main .nums, main .demo-read').forEach(function (e) { if (e.scrollWidth > e.clientWidth + 6) say(e.className, 'row overflows'); });
    var pre = document.createElement('pre'); pre.id = 'lint'; pre.hidden = true; pre.textContent = out.join('\n'); document.body.appendChild(pre);
    document.documentElement.setAttribute('data-lint', String(out.length));
  }


  /* ---------- derivation pointers: a card whose derivation follows ("Where (ID.n) comes from" + div.deriv) says so,
     "derivation below ↓"; a card whose derivation comes right before it says "derived above ↑". Both link to it. ---------- */
  function derivLinks() {
    var byNum = {};
    document.querySelectorAll('main .eq').forEach(function (e) { var t = e.querySelector(':scope > .tag'); if (t) byNum[t.textContent.replace(/[()\s]/g, '')] = e; });
    document.querySelectorAll('main .deriv').forEach(function (d, i) {
      var lead = d.previousElementSibling, cards = [], below = true, target = d;
      if (lead && lead.tagName === 'P' && /^\s*Where\b/.test(lead.textContent)) {
        target = lead;
        var ids = lead.textContent.split(/\bcomes? from\b/)[0].match(/\(([A-L]\d+\.\d+)\)/g);
        if (ids) ids.forEach(function (x) { var c = byNum[x.slice(1, -1)]; if (c) cards.push(c); });
        else { var p = lead.previousElementSibling, k = 0; while (p && k++ < 4 && !p.classList.contains('eq')) p = p.previousElementSibling; if (p && p.classList.contains('eq')) cards.push(p); }
      } else {
        var n = d.nextElementSibling; if (n && n.classList.contains('eq')) { cards.push(n); below = false; }
      }
      if (!cards.length) return;
      target.id = target.id || 'deriv-' + (i + 1);
      cards.forEach(function (c) {
        if (c.querySelector(':scope > .deriv-link')) return;
        var a = H('a', 'deriv-link', c, below ? 'derivation below&nbsp;&darr;' : 'derived above&nbsp;&uarr;'); a.href = '#' + target.id;
        a.title = below ? 'This equation is derived step by step right after the card' : 'This equation is derived step by step just before the card';
        c.classList.add('has-deriv');
      });
    });
  }

  /* ---------- concept videos (videos/<ID>-v<k>.mp4 + videos/index.js, made by tools/video/make.mjs): a strip under the chapter header ---------- */
  /* concept videos (videos/index.js, made by tools/video/make.mjs): a card under the heading of the section it explains; it opens
     into the player in place. A video whose later scene belongs to another section also has a card there, starting at that scene. */
  /* one long video for the whole lecture: under the player stands how far this part goes; it stops 1.5 s after the part, on the topic card that ticks it off.
     play(s): go to s and play; pause(): stop. The player reports its time with time(t). */
  function follow(box, v, bar, t0, t1, start, play, pause) {
    var F = { ran: false }, armed = true, timer = 0, t = start, begin = start, STOP = t1 + 1.5, over = null, mmss = function (s) { s = Math.round(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
    var boxes = [].slice.call(document.querySelectorAll('.vid')), nextBox = boxes.slice(boxes.indexOf(box) + 1).filter(function (b) { return b.vid !== v.id; })[0];
    var tell = function () {
      if (!bar) return; var end = t >= t1 - 0.2;
      if (end !== over) { over = end; bar.className = 'vend' + (end ? ' done' : '');
        bar.innerHTML = end ? '<b>✓ End of this part.</b><span>Read on below, or:</span><button type="button" class="again">Watch it again</button>' + (nextBox ? '<button type="button" class="next">Next part: ' + esc(nextBox.vtitle) + ' ↓</button>' : '')
          : '<span class="vt1"></span><i><u></u></i>';
        if (end) { bar.querySelector('.again').onclick = function () { armed = true; play(begin); };
          if (nextBox) bar.querySelector('.next').onclick = function () { nextBox.querySelector('.vid-card').click(); nextBox.scrollIntoView({ block: 'center' }); }; } }
      if (!end) { bar.querySelector('.vt1').textContent = 'This part ends at ' + mmss(Math.floor(t1)) + ' · ' + mmss(Math.max(0, t1 - t)) + ' left'; bar.querySelector('u').style.width = Math.max(0, Math.min(100, 100 * (t - begin) / (t1 - begin))) + '%'; }
    };
    var halt = function () { if (armed && bar && bar.isConnected) { armed = false; pause(); } };
    F.rest = function () { clearTimeout(timer); };
    F.from = function (s) { t = begin = s; over = null; tell(); };
    F.time = function (now) { if (!t1) return; t = now; clearTimeout(timer);
      if (t < t1 - 1) { armed = true; if (t < begin) begin = t0; } else if (t > STOP + 2) armed = false;          // somebody who moves on past the end is not stopped again
      if (armed && F.ran && t > STOP - 2.5) { if (t >= STOP) halt(); else timer = setTimeout(halt, 1000 * (STOP - t)); }
      tell(); };
    tell(); return F;
  }

  /* the whole lecture as one video, with its cover, right under the chapter header (user, 2026-12-29); the topics are jumps to the parts */
  function wholeVideo(ch, L) {
    var head = document.querySelector('.ch-head'), cut = L.map(function (v) { var y = (window.YOUTUBE || {})[v.id]; return y && y.indexOf('@') > 0 ? y.split('@') : null; });
    if (!head || !L.length || !L[0].whole) return;
    var yt = cut[0] && cut.every(function (c) { return c && c[0] === cut[0][0]; }) ? cut[0][0] : '', file = !yt && L[0].join ? L[0].join[0] : ''; if (!yt && !file) return;
    var mmss = function (s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }, starts = L.map(function (v, i) { return yt ? parseInt(cut[i][1], 10) : v.join[1]; });
    var box = document.createElement('div'); box.className = 'vid whole'; box.id = 'video';
    box.innerHTML = '<button type="button" class="vid-card" aria-expanded="false"><span class="vp"><img src="' + ROOT + 'videos/' + ch.id + '.jpg" alt=""></span><span class="vt"><small>Video of the whole page · ' + mmss(L[0].whole) + '</small><b>' + esc(ch.title) + '</b></span></button><div class="vs" hidden></div>';
    head.appendChild(box); box.vtitle = ch.title;          // inside the header: in line with the text
    var card = box.querySelector('.vid-card'), stage = box.querySelector('.vs');
    box.stop = function () { stage.innerHTML = ''; stage.hidden = true; box.classList.remove('open'); card.setAttribute('aria-expanded', 'false'); };
    card.onclick = function () {
      if (!stage.hidden) { box.stop(); return; }
      document.querySelectorAll('.vid.open').forEach(function (o) { o.stop(); }); if (C.pauseAudio) C.pauseAudio();
      stage.hidden = false; box.classList.add('open'); card.setAttribute('aria-expanded', 'true');
      var parts = L.map(function (v, i) { return '<button type="button" data-t="' + starts[i] + '"><small>' + mmss(starts[i]) + '</small> ' + esc(v.title) + '</button>'; }).join('');
      if (yt) {          // no autoplay, as at the sections: only a press on YouTube's own play button counts as a view
        var addr = function (s) { return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) + '?rel=0&enablejsapi=1' + (s ? '&start=' + Math.floor(s) : ''); }, ran = false;
        stage.innerHTML = '<iframe class="yt" title="' + esc(ch.title) + '" src="' + addr(0) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><div class="vc">' + parts + '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(yt) + '" target="_blank" rel="noopener">Open on YouTube</a></div>';
        var fr = stage.querySelector('iframe'), hear = function (e) { if (!fr.isConnected) { window.removeEventListener('message', hear); return; } if (e.source !== fr.contentWindow) return; try { var d = JSON.parse(e.data).info; if (d && (d.playerState === 1 || d.playerState === 2)) ran = true; } catch (x) { } };
        window.addEventListener('message', hear); fr.onload = function () { fr.contentWindow.postMessage('{"event":"listening","id":1}', 'https://www.youtube-nocookie.com'); };
        stage.querySelectorAll('.vc button').forEach(function (b) { b.onclick = function () { var s = +b.getAttribute('data-t'); if (ran) fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [s + 0.05, true] }), 'https://www.youtube-nocookie.com'); else fr.src = addr(s); }; });
        return;
      }
      stage.innerHTML = '<video controls playsinline src="' + ROOT + 'videos/' + file + '.mp4"><track kind="captions" srclang="en" label="English" src="' + ROOT + 'videos/' + file + '.vtt"></video><div class="vc">' + parts + '</div>';
      var el = stage.querySelector('video'); el.play();
      stage.querySelectorAll('.vc button').forEach(function (b) { b.onclick = function () { el.currentTime = +b.getAttribute('data-t') + 0.05; el.play(); }; });
    };
    if (location.hash === '#video') { card.onclick(); box.scrollIntoView(); }          // from the cover on the start page: the video opens (online it waits for the YouTube play button)
  }

  function videos(ch) {
    var go = function () { loadScript(ROOT + 'videos/index.js', function () {
      var mmss = function (t) { t = Math.round(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
      wholeVideo(ch, (window.VIDEOS || {})[ch.id] || []);
      ((window.VIDEOS || {})[ch.id] || []).forEach(function (v) {
        var at = {}; at[v.section] = 0; v.chapters.forEach(function (c) { if (c[2] && at[c[2]] == null) at[c[2]] = c[0]; });
        Object.keys(at).forEach(function (id) {
          var sec = document.getElementById(id), h = sec && sec.querySelector(':scope > h2'); if (!h) return;
          var from = at[id], part = from ? v.chapters.filter(function (c) { return c[0] === from; })[0][1] : '';
          var box = document.createElement('div'), yt = (window.YOUTUBE || {})[v.id], t0 = 0, t1 = 0, tc = null; box.className = 'vid';
          // "id@207-478": one YouTube video for the whole lecture, this section is the part from 207 s to 478 s; a plain "id" is a video of its own
          if (yt && yt.indexOf('@') > 0) { var cut = yt.split('@'), se = cut[1].split('-'); yt = cut[0]; t0 = +se[0]; t1 = +se[1]; if (se[2]) tc = +se[2]; }
          else if (!yt && v.join) { t0 = v.join[1]; t1 = v.join[2]; tc = v.join[3]; }          // Courses/: the same joined video of the chapter as a file, [file name, start, end]
          var clk = function (s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };          // the times on the card are those that the player shows (author, 2026-12-31)
          var go0 = !from && tc != null ? tc : t0 + from;          // the first part opens on the lecture's table of contents, every other part exactly at its own start
          box.innerHTML = '<button type="button" class="vid-card" aria-expanded="false"><span class="vp"><img src="' + ROOT + 'videos/' + v.id + '-' + id + '.jpg" alt=""></span><span class="vt"><small>Video · ' + (t1 ? clk(go0) + ' to ' + clk(t1) + ' of the full video' : mmss(v.seconds) + (from ? ' · starts at ' + mmss(from) : '')) + '</small><b>' + esc(part ? (/[?!]$/.test(v.title) ? v.title + ' ' + part : v.title + ': ' + part.charAt(0).toLowerCase() + part.slice(1)) : v.title) + '</b></span></button><div class="vs" hidden></div>';
          var prev = h.nextElementSibling; while (prev && prev.classList.contains('vid')) { h = prev; prev = prev.nextElementSibling; }
          h.insertAdjacentElement('afterend', box); box.vid = v.id; box.vtitle = v.title;
          if (yt && !t1) {          /* online copy only (assets/youtube.js): YouTube's preview picture; a click plays the YouTube player here in the page */
            var pic = box.querySelector('img'), own = pic.src; pic.onerror = function () { pic.onerror = null; pic.src = own; }; pic.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(yt) + '/hqdefault.jpg';
          }
          var card = box.querySelector('.vid-card'), stage = box.querySelector('.vs');
          box.stop = function () { stage.innerHTML = ''; stage.hidden = true; box.classList.remove('open'); card.setAttribute('aria-expanded', 'false'); };
          card.onclick = function () {
            if (!stage.hidden) { box.stop(); return; }
            document.querySelectorAll('.vid.open').forEach(function (o) { o.stop(); }); if (C.pauseAudio) C.pauseAudio();
            stage.hidden = false; box.classList.add('open'); card.setAttribute('aria-expanded', 'true');
            // the parts of the video: time and topic, a click jumps there
            var parts = v.chapters.map(function (c) { var s = Math.floor(t0 + c[0]); return '<button type="button" data-t="' + (t0 + c[0]) + '"><small>' + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) + '</small> ' + esc(c[1]) + '</button>'; }).join('');
            if (yt) {
              // no autoplay: YouTube counts a view only when the play button inside its player is pressed (IFrame API reference, playVideo)
              var addr = function (s) { return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) + '?rel=0&enablejsapi=1' + (s ? '&start=' + Math.floor(s) : ''); };
              stage.innerHTML = '<iframe class="yt" title="' + esc(v.title) + '" src="' + addr(go0) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
                (t1 ? '<div class="vend"></div>' : '') + '<div class="vc">' + parts + '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(yt) + (go0 ? '&t=' + Math.floor(go0) + 's' : '') + '" target="_blank" rel="noopener">Open on YouTube</a></div>';
              var fr = stage.querySelector('iframe'), say = function (f, a) { fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: f, args: a }), 'https://www.youtube-nocookie.com'); };
              // a topic button: jumps in a video that runs; before the first play it only sets the starting point
              var F = follow(box, v, stage.querySelector('.vend'), t0, t1, go0, function (s) { say('seekTo', [s + 0.05, true]); say('playVideo', []); }, function () { if (fr.isConnected) say('pauseVideo', []); });
              var hear = function (e) { if (!fr.isConnected) { window.removeEventListener('message', hear); F.rest(); return; } if (e.source !== fr.contentWindow) return; var d; try { d = JSON.parse(e.data).info; } catch (x) { return; } if (!d) return;
                if (d.playerState === 1 || d.playerState === 2) F.ran = true;
                if (d.playerState != null && d.playerState !== 1) F.rest();
                if (d.currentTime != null) F.time(d.currentTime); };
              window.addEventListener('message', hear); fr.onload = function () { fr.contentWindow.postMessage('{"event":"listening","id":1}', 'https://www.youtube-nocookie.com'); };
              stage.querySelectorAll('.vc button').forEach(function (b) { b.onclick = function () { var s = +b.getAttribute('data-t'); if (F.ran) say('seekTo', [s + 0.05, true]); else { F.from(s); fr.src = addr(s); } }; });
              return;
            }
            var file = v.join ? v.join[0] : v.id;          // the chapter's joined video, or (while that is being made) the part alone
            stage.innerHTML = '<video controls playsinline src="' + ROOT + 'videos/' + file + '.mp4' + (go0 ? '#t=' + go0 : '') + '"><track kind="captions" srclang="en" label="English" src="' + ROOT + 'videos/' + file + '.vtt"></video>' + (t1 ? '<div class="vend"></div>' : '') +
              '<div class="vc">' + parts + '</div>';
            var el = stage.querySelector('video'); var L = t1 ? follow(box, v, stage.querySelector('.vend'), t0, t1, go0, function (s) { el.currentTime = s + 0.05; el.play(); }, function () { el.pause(); }) : null;
            if (L) { el.ontimeupdate = function () { if (el.seeking) return; L.ran = !el.paused; L.time(el.currentTime); }; el.onpause = L.rest; }
            if (go0) { var jump = function () { if (Math.abs(el.currentTime - go0) > 1) el.currentTime = go0 + 0.05; }; el.currentTime = go0 + 0.05; el.addEventListener('loadedmetadata', jump, { once: true }); }          // some browsers forget a jump made before the file is open
            el.play();
            stage.querySelectorAll('.vc button').forEach(function (b) { b.onclick = function () { el.currentTime = +b.getAttribute('data-t') + 0.05; el.play(); }; });
          };
        });
      });
    }); };
    loadScript(ROOT + 'assets/youtube.js', go, go);          // online copy: which videos are on YouTube; the offline Courses/ has no such file and plays its own video files
  }

  /* ---------- narration: a spoken walk-through (audio/<ID>.mp3 + audio/<ID>.cues.js, made by tools/narrate/narrate.py).
     While it plays, the part of the page being talked about is highlighted and scrolled into view. ---------- */
  var NSEL = { fig: 'main figure', eq: 'main div.eq', demo: 'main div.demo', table: 'main table', ex: 'main div.ex', trap: 'main div.trap', ind: 'main div.industry' };
  function narrTarget(t) {
    if (t === 'top') return document.querySelector('.ch-head');
    if (t === 'bg') return document.querySelector('main .bg');
    if (t === 'bigpic') return document.querySelector('main .bigpic');
    if (t === 'check') return document.querySelector('main section.check');
    var m = /^(\w+):(.+)$/.exec(t); if (!m) return null;
    if (m[1] === 'sec') return document.getElementById(m[2]);
    if (m[1] === 'lecture') return document.getElementById('lecture-' + m[2]);
    return NSEL[m[1]] ? document.querySelectorAll(NSEL[m[1]])[parseInt(m[2], 10) - 1] || null : null;
  }
  function narration(ch) {
    // lectures of this chapter: from make_courses.py (course folders); the source site has one, unnumbered
    var L = ch.lectures || [{ n: ch.lec || 0, part: 1, of: 1, first: '', mins: ch.mins }];
    var fmt = function (s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
    // an appendix part (tools/lectures.py: appendix: true, part n+1 of n) is optional and has no lecture number of its own:
    // it is "Appendix to Lecture N", N = the chapter's last main lecture (l.n, set by make_courses.py)
    var name = function (l) { return l.appendix ? (l.n ? 'Appendix to Lecture ' + l.n : 'Appendix') : (l.n ? 'Lecture ' + l.n : 'This lecture') + (l.of > 1 ? ' (part ' + l.part + ' of ' + l.of + ')' : ''); };
    var nMain = L.filter(function (l) { return !l.appendix; }).length;
    var bar = null, au = null, N = null, cur = -1, lastUser = 0;
    var mine = function () { lastUser = Date.now(); };             // the reader scrolled: stop following for a few seconds
    window.addEventListener('wheel', mine, { passive: true }); window.addEventListener('touchmove', mine, { passive: true });
    document.addEventListener('keydown', function (e) { if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End)$/.test(e.key)) mine(); });
    document.addEventListener('keydown', function (e) { if (bar && e.code === 'Space' && !/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)) { e.preventDefault(); au.paused ? au.play() : au.pause(); } });
    // a banner where each lecture of a long chapter begins
    L.forEach(function (l) {
      if (!l.appendix && nMain < 2) return;
      var s = l.first && document.getElementById(l.first); if (!s) return;
      var b = document.createElement('div'); b.className = 'lec-break' + (l.appendix ? ' appx' : ''); b.id = 'lecture-' + l.part;
      b.innerHTML = l.appendix ? '<span class="lb-n">' + esc(name(l)) + '</span><span class="lb-t">' + esc(ch.title) + ' · optional · ≈ ' + l.mins + ' min</span>'
        : '<span class="lb-n">' + (l.n ? 'Lecture ' + l.n : 'Lecture part ' + l.part) + '</span><span class="lb-t">' + esc(ch.title) + ' · part ' + l.part + ' of ' + l.of + ' · ≈ ' + l.mins + ' min</span>';
      s.parentNode.insertBefore(b, s);
    });
    function label(key) { var m = /-(\d+)$/.exec(key), l = L.filter(function (x) { return x.part === +m[1]; })[0] || L[0]; return name(l); }
    // "follow" on: the part being spoken is highlighted and kept in view; off: no highlight, no scrolling
    function following() { return bar && bar.querySelector('.n-follow').checked; }
    function show(i, force) {
      if (i === cur && !force) return;
      var old = cur >= 0 ? narrTarget(N.cues[cur].target) : null; if (old) old.classList.remove('narr-on');
      cur = i; if (i < 0 || !following()) return;
      var el = narrTarget(N.cues[i].target); if (!el) return;
      el.classList.add('narr-on');
      if (force || Date.now() - lastUser > 5000) el.scrollIntoView({ behavior: 'smooth', block: el.getBoundingClientRect().height > window.innerHeight * 0.7 ? 'start' : 'center' });
    }
    function at(t) { var i = -1; for (var k = 0; k < N.cues.length; k++) if (N.cues[k].t <= t + 0.05) i = k; return i; }
    function close() { if (!bar) return; au.pause(); show(-1); bar.remove(); bar = null; au = null; cur = -1; N = null; secState(); }
    // section play buttons: each section of the page starts its lecture's audio at that section; playing then simply
    // continues (next section, next lecture), so a section is a starting point, not a separate recording.
    var SECT = /^(bg|bigpic|check|sec:)/, secBtns = [], curSec = null;
    function secOf(t) { var s = null; secBtns.forEach(function (b) { var m = b.dataset.s.split('@'); if (m[0] === N.key && +m[1] <= t + 0.05 && (!s || +m[1] >= +s.split('@')[1])) s = b.dataset.s; }); return s; }
    function secState() {
      var s = bar ? secOf(au.currentTime) : null, playing = bar && !au.paused;
      if (s === curSec && secBtns.playing === playing) return; curSec = s; secBtns.playing = playing;
      secBtns.forEach(function (b) { var on = b.dataset.s === s; b.classList.toggle('on', on); b.querySelector('.sp-i').innerHTML = on && playing ? '&#10074;&#10074;' : '&#9654;'; });
    }
    // granularity: every section gets a button; a section longer than LONG also gets smaller buttons at its main items
    // (figures, worked examples, demos, key equations), at least GAP apart, so each piece is a few minutes long.
    var LONG = 8 * 60, GAP = 3 * 60, FILL = 7 * 60, SUB = /^(fig|ex|demo|eq):/;
    function sectionButtons(key) {
      var cs = window.NARRATIONS[key].cues, dur = window.NARRATIONS[key].duration, picks = [];
      var bound = function (c) { return SECT.test(c.target) || /^(lecture|top):/.test(c.target) || c.target === 'top'; };
      cs.forEach(function (c, i) {
        if (!SECT.test(c.target)) return;
        var end = dur; for (var k = i + 1; k < cs.length; k++) if (bound(cs[k])) { end = cs[k].t; break; }
        picks.push({ c: c, sub: false });
        if (end - c.t <= LONG) return;
        var host = narrTarget(c.target), last = c.t;
        for (var k = i + 1; k < cs.length && cs[k].t < end; k++) {
          var x = cs[k]; if (!SECT.test(x.target) && SUB.test(x.target) && x.t - last >= GAP && end - x.t >= 90) {
            var el = narrTarget(x.target);
            if (!el || (x.target.indexOf('eq:') === 0 && !el.classList.contains('key'))) continue;
            if (host && Math.abs(el.getBoundingClientRect().left - host.getBoundingClientRect().left) > 30) continue;   // only items on the column's left edge
            picks.push({ c: x, sub: true }); last = x.t;
          }
        }
        // fill: a piece still longer than FILL is split at the item nearest its middle (any figure, table, equation, example...)
        var mine = picks.filter(function (p) { return p.c.t >= c.t && p.c.t < end; }).map(function (p) { return p.c.t; }).concat([end]);
        for (var g = 0; g + 1 < mine.length; g++) {
          var a = mine[g], z = mine[g + 1]; if (z - a <= FILL) continue;
          var best = null; cs.forEach(function (x) {
            if (!/^(fig|ex|demo|eq|table|trap|ind):/.test(x.target) || x.t - a < 120 || z - x.t < 120) return;
            var el = narrTarget(x.target); if (!el || (host && Math.abs(el.getBoundingClientRect().left - host.getBoundingClientRect().left) > 30)) return;
            if (!best || Math.abs(x.t - (a + z) / 2) < Math.abs(best.t - (a + z) / 2)) best = x; });
          if (best) { picks.push({ c: best, sub: true }); mine.splice(g + 1, 0, best.t); g--; }
        }
      });
      picks.sort(function (p, q) { return p.c.t - q.c.t; });
      picks.forEach(function (p, j) {
        var host = narrTarget(p.c.target); if (!host || host.querySelector(':scope > .sec-play')) return;
        var nx = j + 1 < picks.length ? picks[j + 1].c.t : dur;
        for (var k = 0; k < cs.length; k++) if (cs[k].t > p.c.t && cs[k].t < nx && /^lecture:/.test(cs[k].target)) { nx = cs[k].t; break; }
        var b = document.createElement('button'); b.className = 'sec-play' + (p.sub ? ' sub' : ''); b.dataset.s = key + '@' + p.c.t;
        b.title = 'Listen from here (' + label(key) + ', at ' + fmt(p.c.t) + '). It keeps playing into what follows.';
        b.innerHTML = '<span class="sp-i">&#9654;</span><span class="sp-t">' + Math.max(1, Math.round((nx - p.c.t) / 60)) + ' min</span>';
        b.onclick = function () { if (bar && curSec === b.dataset.s) { au.paused ? au.play() : au.pause(); return; } open(key, p.c.t); };
        host.classList.add('has-play'); host.insertBefore(b, host.firstChild); secBtns.push(b);
      });
    }
    C.pauseAudio = function () { if (au && !au.paused) au.pause(); };
    function open(key, from) {
      document.querySelectorAll('.vid.open video').forEach(function (v) { v.pause(); });
      if (bar && N.key === key) {
        if (from == null) { au.paused ? au.play() : au.pause(); return; }
        au.currentTime = from; lastUser = 0; show(at(from), true); au.play(); return;
      }
      close(); N = window.NARRATIONS[key]; N.key = key;
      au = new Audio(ROOT + 'audio/' + key + '.mp3'); au.preload = 'auto';
      if (from) au.currentTime = from;
      // the audio was rebuilt after this page was opened: its cue times no longer match, so reload the page once
      au.addEventListener('loadedmetadata', function () {
        if (!N || !isFinite(au.duration) || Math.abs(au.duration - N.duration) < 1.5) return;
        var flag = 'spc-reload-' + key; try { if (sessionStorage.getItem(flag)) return; sessionStorage.setItem(flag, '1'); } catch (e) { return; }
        au.pause(); var nm = bar && bar.querySelector('.n-name'); if (nm) nm.textContent = 'The lecture audio was updated: reloading the page…';
        setTimeout(function () { location.reload(); }, 900);
      });
      var startAt = from || 0;
      bar = document.createElement('div'); bar.className = 'narr-bar';
      bar.innerHTML = '<button class="n-play" title="Play / pause (space)">&#10074;&#10074;</button><button class="n-back" title="Back 15 s">&#8722;15</button><button class="n-fwd" title="Forward 15 s">+15</button>' +
        '<span class="n-name">' + esc(label(key)) + '</span><input class="n-pos" type="range" min="0" max="' + N.duration + '" step="0.5" value="' + startAt + '"><span class="n-time">' + fmt(startAt) + ' / ' + fmt(N.duration) + '</span>' +
        '<select class="n-rate" title="Speed"><option>0.9</option><option selected>1</option><option>1.15</option><option>1.3</option><option>1.5</option></select>' +
        '<label class="n-fl"><input class="n-follow" type="checkbox" checked> follow</label><button class="n-close" title="Stop">&#10005;</button>';
      document.body.appendChild(bar);
      var pos = bar.querySelector('.n-pos'), tm = bar.querySelector('.n-time'), pl = bar.querySelector('.n-play');
      au.addEventListener('timeupdate', function () { if (!N) return; pos.value = au.currentTime; tm.textContent = fmt(au.currentTime) + ' / ' + fmt(N.duration); show(at(au.currentTime)); secState(); });
      au.addEventListener('play', function () { secState(); pl.innerHTML = '&#10074;&#10074;';  });
      au.addEventListener('pause', function () { secState(); pl.innerHTML = '&#9654;';  });
      au.addEventListener('ended', function () { var m = /^(.*)-(\d+)$/.exec(key), nx = m[1] + '-' + (+m[2] + 1); if (window.NARRATIONS[nx]) open(nx); });
      pl.onclick = function () { au.paused ? au.play() : au.pause(); };
      bar.querySelector('.n-back').onclick = function () { au.currentTime = Math.max(0, au.currentTime - 15); lastUser = 0; };
      bar.querySelector('.n-fwd').onclick = function () { au.currentTime = Math.min(N.duration, au.currentTime + 15); lastUser = 0; };
      pos.oninput = function () { au.currentTime = +pos.value; lastUser = 0; show(at(au.currentTime), true); };
      bar.querySelector('.n-rate').onchange = function () { au.playbackRate = +this.value; };
      bar.querySelector('.n-close').onclick = close;
      bar.querySelector('.n-follow').onchange = function () { lastUser = 0; show(at(au.currentTime), true); };     // on: jump to the part being spoken now; off: clear the highlight
      if (from) show(at(from), true);
      au.play();
    }
    L.forEach(function (l) {
      var key = ch.id + '-' + l.part;
      loadScript(ROOT + 'audio/' + key + '.cues.js', function () {
        if (!window.NARRATIONS || !window.NARRATIONS[key]) return;
        sectionButtons(key);
      });
    });
  }

  /* ---------- per-section 'read' marks and the chapter ring ---------- */
  function sectionMarks(ch) {
    var list = [].slice.call(document.querySelectorAll('main section.sec[id]')).filter(function (s) { return !s.classList.contains('sources') && s.querySelector(':scope > h2'); });
    if (!list.length) return;
    var st = secs[ch.id] || (secs[ch.id] = { n: 0, r: {} }); st.r = st.r || {};
    var ids = list.map(function (s) { return s.id; });
    Object.keys(st.r).forEach(function (k) { if (ids.indexOf(k) < 0) delete st.r[k]; });
    if (C.isDone(ch.id) && !Object.keys(st.r).length) ids.forEach(function (k) { st.r[k] = 1; });   // a chapter marked done before this feature
    st.n = ids.length; saveSecs();
    var head = document.querySelector('.ch-head'), chip = null;
    if (head) { chip = H('span', 'sec-prog', null); var h1 = head.querySelector('h1'); (h1 && h1.nextSibling ? head.insertBefore(chip, h1.nextSibling) : head.appendChild(chip)); }
    function refresh() {
      var r = Object.keys(st.r).length, all = r === st.n;
      if (all !== C.isDone(ch.id)) C.setDone(ch.id, all);
      if (chip) chip.innerHTML = C.ring(ch.id, 22) + '<span>' + r + ' of ' + st.n + ' sections read</span>';
      document.querySelectorAll('.sidebar a.ch-link[data-ch="' + ch.id + '"]').forEach(function (a) { var p = a.querySelector('.prog'); if (p) p.innerHTML = C.ring(ch.id, 15); a.classList.toggle('done', all); });
      var cl = document.querySelector('.sidebar a.ch-link[data-ch="' + ch.id + '"]'), pc = cl && cl.closest('details') && cl.closest('details').querySelector('.cnt'); if (pc) pc.textContent = ch.part.chapters.filter(function (c) { return C.isDone(c.id); }).length + '/' + C.outline().filter(function (p) { return p.id === ch.part.id; })[0].chapters.length;
      var db = document.querySelector('.done-btn'); if (db) { db.classList.toggle('on', all); db.textContent = all ? '✓ Done' : 'Mark done'; }
      list.forEach(function (s) { var b = s.querySelector(':scope > h2 .sec-mark'), on = !!st.r[s.id]; if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.title = on ? 'Read: click to unmark' : 'Mark this section as read'; } });
    }
    list.forEach(function (s) {
      var b = H('button', 'sec-mark', s.querySelector(':scope > h2')); b.type = 'button'; b.setAttribute('aria-label', 'Section read');
      b.onclick = function (ev) { ev.preventDefault(); if (st.r[s.id]) delete st.r[s.id]; else st.r[s.id] = 1; saveSecs(); refresh(); };
    });
    C.markAll = function (v) { ids.forEach(function (k) { if (v) st.r[k] = 1; else delete st.r[k]; }); saveSecs(); refresh(); };
    refresh();
  }

  /* ---------- cheat sheet: show each entry's figure beside it ----------
     The figure of an entry is the first figure after its equation card in the same section (else the last one before
     it in that section); a .ci may name another with data-fig="fig-12", or none with data-fig="none". */
  function cheatFigures() {
    document.querySelectorAll('.cheat .ci').forEach(function (ci) {
      if (ci.querySelector('.ci-fig')) return;
      var want = ci.getAttribute('data-fig'), fig = null;
      if (want === 'none') return;
      if (want) fig = document.getElementById(want);
      if (!fig) {
        var r = ci.querySelector('.ci-ref'), m = r && r.textContent.match(/\(([A-L]\d)\.(\d+)\)/), card = m && document.getElementById('eq-' + m[2]);
        var sec = card && card.closest('section.sec');
        if (sec) {
          var figs = [].slice.call(sec.querySelectorAll('figure.fig'));
          fig = figs.filter(function (f) { return card.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING; })[0] ||
                figs.filter(function (f) { return card.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_PRECEDING; }).pop() || null;
        }
      }
      if (!fig) return;
      var g = ci.closest('.cheat-group'); if (g && g.getAttribute('data-shown') && g.getAttribute('data-shown').split(' ').indexOf(fig.id) >= 0) return;   // once per group
      if (g) g.setAttribute('data-shown', ((g.getAttribute('data-shown') || '') + ' ' + fig.id).trim());
      var art = fig.querySelector('svg'); if (!art) return;
      var a = H('a', 'ci-fig', null); a.href = '#' + fig.id; a.title = 'Go to the figure';
      var host = art.closest('.plot'), box = H('div', host ? host.className : 'fig-art', a);   // same container class, so the plot styles apply
      box.appendChild(art.cloneNode(true));
      var lab = fig.querySelector('figcaption .fn'); H('span', 'ci-fig-n', a, lab ? lab.textContent : '');
      ci.appendChild(a); ci.classList.add('has-fig');
    });
  }

  /* ---------- glossary panel: slides in from the right, the page stays where it is ---------- */
  var EMBED = /[?&]panel=1(&|$)/.test(location.search);
  function glossDrawer() {
    var link = document.querySelector('.topbar nav a[href$="glossary.html"]');
    if (!link || document.body.getAttribute('data-page') === 'glossary') return;
    var d = H('aside', 'gloss-drawer', document.body), frame = null, shown = '';
    d.setAttribute('aria-label', 'Glossary'); d.setAttribute('aria-hidden', 'true');
    H('div', 'gd-head', d, '<b>Glossary</b><a class="gd-full" href="' + link.href + '">Full page</a><button class="icon-btn gd-close" title="Close (Esc)" aria-label="Close the glossary">×</button>');
    function theme() { return document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
    function load() { var u = link.href.split('?')[0] + '?panel=1&theme=' + theme(); if (frame && shown !== u) { frame.src = u; shown = u; } }
    function set(open) {
      if (open && !frame) { frame = H('iframe', '', d); frame.title = 'Glossary'; }
      if (open) load();
      document.body.classList.toggle('gloss-open', open); d.setAttribute('aria-hidden', open ? 'false' : 'true'); link.classList.toggle('on', open);
      try { sessionStorage.setItem('spc-gloss', open ? '1' : ''); } catch (e) { }
    }
    link.addEventListener('click', function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; ev.preventDefault(); document.body.classList.add('gloss-anim'); set(!document.body.classList.contains('gloss-open')); });
    d.querySelector('.gd-close').onclick = function () { set(false); };
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && document.body.classList.contains('gloss-open')) set(false); });
    new MutationObserver(function () { if (document.body.classList.contains('gloss-open')) load(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    try { if (sessionStorage.getItem('spc-gloss')) set(true); } catch (e) { }
  }

  /* ---------- init ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var id = document.body.getAttribute('data-chapter'), ch = id ? C.chapter(id) : null;
    if (id && !ch) report('Unknown chapter id "' + id + '" — add it to assets/chapters.js');
    if (EMBED) { document.documentElement.classList.add('embed'); var bt = document.createElement('base'); bt.target = '_top'; document.head.appendChild(bt); defs(); }   // inside the glossary panel: no chrome, links open in the page
    else { defs(); topbar(); sidebar(id); glossDrawer(); }
    if (ch) { chapterChrome(ch); narration(ch); videos(ch); }
    number(ch); derivLinks();
    if (ch && !EMBED) sectionMarks(ch);
    window.addEventListener('load', cheatFigures);
    math();
    loadScript(ROOT + 'assets/ready.js', function () { ready = window.COURSE_READY || null; markPlanned(); document.dispatchEvent(new Event('course-ready')); });
    document.querySelectorAll('.demo[data-error]').forEach(function (d) { report('Demo "' + d.id + '": ' + d.getAttribute('data-error')); });
  });
})();
