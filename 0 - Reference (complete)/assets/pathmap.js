/* ============================================================
   pathmap.js — the prerequisite map on the course map page.
   Rows run from first to last: a chapter needs only chapters in rows above it,
   and chapters in the same row can be read in either order.
   Built from the `pre` lists in chapters.js; highlights come from the courses
   (reference site) and the named study paths (COURSE.paths).
   Usage: Course.pathMap(hostElement)   (after course.js)
   ============================================================ */
(function () {
  var W = 4;   // chapters per row at most
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hrs(m) { return m < 90 ? Math.round(m) + ' min' : (Math.round(m / 30) / 2) + ' h'; }
  // course of a chapter: set by make_courses.py; in the source site, from the part letter
  function courseOf(c) { return c.course || ({ A: 1, B: 1, C: 1, D: 1, E: 1, F: 2, G: 2, H: 2, I: 3, J: 3, K: 4, L: 4 })[c.id.charAt(0)] || 1; }

  function layout(chs, ext) {
    var by = {}, row = {}, col = {}, rows = [], all = {}, dep = {};
    chs.forEach(function (c) { by[c.id] = all[c.id] = c; });
    Object.keys(ext || {}).forEach(function (k) { if (!all[k]) all[k] = ext[k]; });
    function pre(c) { return (c.pre || []).filter(function (x) { return by[x]; }); }
    // depth in the whole course (prerequisites in other courses count), so that a chapter whose
    // prerequisites are all in another course does not float to the top row
    function depth(id) { if (dep[id] != null) return dep[id]; dep[id] = 0; var c = all[id];
      return dep[id] = ((c && c.pre) || []).filter(function (x) { return all[x]; }).reduce(function (m, x) { return Math.max(m, depth(x) + 1); }, 0); }
    var levels = chs.map(function (c) { return depth(c.id); }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
    function minRow(c) { return levels.indexOf(depth(c.id)); }
    // width-limited layering in course order: each chapter goes to the first row below all its prerequisites that has room
    var left = chs.slice(), guard = 0;
    while (left.length && guard++ < 1000) {
      for (var k = 0; k < left.length; k++) {
        var c = left[k], p = pre(c);
        if (p.every(function (x) { return row[x] != null; })) {
          var r = p.reduce(function (m, x) { return Math.max(m, row[x] + 1); }, minRow(c));
          while ((rows[r] || []).length >= W) r++;
          (rows[r] = rows[r] || []).push(c.id); row[c.id] = r; left.splice(k, 1); break;
        }
      }
    }
    // inside a row: order by the mean column of the prerequisites, then place on a grid of 2W half-columns
    rows.forEach(function (ids, r) {
      var want = {};
      ids.forEach(function (id, i) {
        var p = pre(by[id]).filter(function (x) { return col[x] != null; });
        want[id] = p.length ? p.reduce(function (s, x) { return s + col[x]; }, 0) / p.length : W - ids.length + 2 * i;
      });
      ids.sort(function (a, b) { return want[a] - want[b]; });
      var at = -2;
      ids.forEach(function (id, i) {
        var lo = at + 2, hi = 2 * W - 2 - 2 * (ids.length - 1 - i);
        at = Math.max(lo, Math.min(hi, Math.round(want[id])));
        col[id] = at;
      });
    });
    return { by: by, row: row, col: col, rows: rows, pre: pre };
  }

  Course.pathMap = function (host) {
    if (!host) return;
    var D = window.COURSE, chs = Course.chapters(), L = layout(chs, D.external), by = L.by;
    var post = {}; chs.forEach(function (c) { L.pre(c).forEach(function (x) { (post[x] = post[x] || []).push(c.id); }); });
    function anc(id, set) { set = set || {}; L.pre(by[id]).forEach(function (x) { if (!set[x]) { set[x] = 1; anc(x, set); } }); return set; }
    // highlights: the courses (in the reference) and the named paths with at least three chapters here
    var hl = [];
    if (D.partLabel && D.parts.length > 1) D.parts.forEach(function (p) { hl.push({ label: D.partLabel + ' ' + p.id, title: p.title, ids: p.chapters.map(function (c) { return c.id; }), course: true }); });
    (D.paths || []).forEach(function (p) {
      if (!p[2]) return;
      var ids = p[2].filter(function (x) { return by[x]; });
      if (ids.length >= 3) hl.push({ label: p[0], title: p[1], ids: ids, of: p[2].length });
    });

    var h = '<div class="pm-bar" role="group" aria-label="Highlight a course or a study path"><span class="pm-lab">Highlight</span>';
    hl.forEach(function (x, i) { h += '<button type="button" class="pm-hl' + (x.course ? ' pm-c' + x.label.split(' ').pop() : '') + '" data-hl="' + i + '" aria-pressed="false" title="' + esc(x.title) + '">' + esc(x.label) + '<small>' + x.ids.length + (x.of && x.of > x.ids.length ? ' here' : '') + '</small></button>'; });
    h += '</div><p class="pm-legend"><span><svg width="30" height="8" aria-hidden="true"><line class="k-pre" x1="1" y1="4" x2="29" y2="4"/></svg>builds on</span><span><i class="pm-ancbox"></i>earlier prerequisites</span><span><svg width="30" height="8" aria-hidden="true"><line class="k-post" x1="1" y1="4" x2="29" y2="4"/></svg>opens</span><span class="pm-hint">Point to a chapter to draw its links, click it to open; <kbd>Esc</kbd> clears.</span></p>';
    h += '<div class="pm-body"><div class="pm-wrap"><div class="pm-map" style="--pm-cols:' + 2 * W + '"><svg class="pm-edges" aria-hidden="true"></svg>';
    chs.forEach(function (c) {
      var ext = (c.pre || []).filter(function (x) { return !by[x]; });
      h += '<a class="pm-node pm-c' + courseOf(c) + (Course.isDone(c.id) ? ' done' : '') + '" href="' + Course.chUrl(c) + '" data-id="' + c.id + '" style="grid-row:' + (L.row[c.id] + 1) + ';grid-column:' + (L.col[c.id] + 1) + ' / span 2">'
        + '<span class="pm-id">' + (Course.isDone(c.id) ? '✓ ' : '') + c.id + (D.lectures && c.lec ? '<small>L' + Course.lecNum(c) + '</small>' : '') + '</span><span class="pm-t">' + esc(c.title) + '</span>'
        + '<span class="pm-sr">; ' + (L.pre(c).length ? 'builds on ' + L.pre(c).join(', ') : 'needs no earlier chapter') + (ext.length ? '; also uses ' + ext.join(', ') : '') + '</span><span class="pm-ord" aria-hidden="true"></span></a>';
    });
    h += '</div></div><aside class="pm-detail" aria-live="polite"></aside></div>';
    host.innerHTML = h;

    var map = host.querySelector('.pm-map'), svg = host.querySelector('.pm-edges'), det = host.querySelector('.pm-detail'), nodes = {};
    host.querySelectorAll('.pm-node').forEach(function (a) { nodes[a.getAttribute('data-id')] = a; });
    var pinned = null, cur = null, hlOn = null, lastKey = null, STEP = 110;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    // draw a line along its length (delay < 0: show it at once)
    function grow(e, delay, marker) {
      if (e._an) { e._an.cancel(); e._an = null; }
      e.style.strokeDasharray = ''; e.setAttribute('marker-end', marker || '');
      if (delay < 0 || still || !e.animate) return;
      var n = e.getTotalLength(); if (!n) return;
      e.style.strokeDasharray = n + ' ' + n; e.removeAttribute('marker-end');
      e._an = e.animate([{ strokeDashoffset: n }, { strokeDashoffset: 0 }], { duration: 360, delay: delay, easing: 'ease-out', fill: 'backwards' });
      e._an.onfinish = function () { e.style.strokeDasharray = ''; if (marker) e.setAttribute('marker-end', marker); e._an = null; };
    }
    // a study path: one line through its chapters in order, drawn chapter by chapter
    function route(H, fresh) {
      var g = svg.querySelector('.pm-route');
      if (!fresh && g) return;
      if (g) g.remove();
      if (!H || H.course) return;
      var mb = map.getBoundingClientRect(), s = '';
      function c(id) { var r = nodes[id].getBoundingClientRect(); return [r.left + r.width / 2 - mb.left, r.top + r.height / 2 - mb.top, r.height / 2]; }
      for (var i = 1; i < H.ids.length; i++) {
        var a = c(H.ids[i - 1]), b = c(H.ids[i]), down = b[1] > a[1] + 4, up = b[1] < a[1] - 4;
        var y1 = down ? a[1] + a[2] : up ? a[1] - a[2] : a[1], y2 = down ? b[1] - b[2] - 2 : up ? b[1] + b[2] + 2 : b[1], m = (y2 - y1) / 2;
        s += '<path class="pm-step" d="M' + a[0].toFixed(1) + ' ' + y1.toFixed(1) + ' C' + a[0].toFixed(1) + ' ' + (y1 + m).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + (y2 - m).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + y2.toFixed(1) + '"/>';
      }
      g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'pm-route'); g.innerHTML = s; svg.appendChild(g);
      g.querySelectorAll('path').forEach(function (e, i) { grow(e, i * 1.6 * STEP, 'url(#pm-route)'); });
    }

    function edges() {
      var mb = map.getBoundingClientRect(), s = '';
      svg.setAttribute('width', mb.width); svg.setAttribute('height', mb.height); svg.setAttribute('viewBox', '0 0 ' + mb.width + ' ' + mb.height);
      chs.forEach(function (c) {
        var b = nodes[c.id].getBoundingClientRect();
        L.pre(c).forEach(function (x) {
          var a = nodes[x].getBoundingClientRect(), x1 = a.left + a.width / 2 - mb.left, y1 = a.bottom - mb.top, x2 = b.left + b.width / 2 - mb.left, y2 = b.top - mb.top - 2, m = (y2 - y1) / 2;
          s += '<path data-a="' + x + '" data-b="' + c.id + '" d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C' + x1.toFixed(1) + ' ' + (y1 + m).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + (y2 - m).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>';
        });
      });
      var mk = ['def', 'k-pre', 'k-anc', 'k-post', 'route'].map(function (k) { return '<marker id="pm-' + k + '" class="pm-m ' + k + '" viewBox="0 0 8 8" refX="7" refY="4" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L8 4 L0 8 z"/></marker>'; }).join('');
      svg.innerHTML = '<defs>' + mk + '</defs>' + s; lastKey = null; paint();
    }
    function links(ids) { return ids.map(function (x) { return '<a href="' + Course.chUrl(by[x]) + '">' + x + ' ' + esc(by[x].title) + '</a>'; }).join(''); }
    function detail(id) {
      if (!id) {
        var roots = (L.rows[0] || []).slice().sort();
        det.innerHTML = '<p class="pm-k">No chapter selected</p><p>Begin in the top row with ' + roots.join(' or ') + ', or point to any chapter to see what it builds on and what it opens. ' + (hl.length ? 'The buttons above mark a course or a study path; the small numbers give its order.' : '') + '</p>';
        return;
      }
      var c = by[id], p = L.pre(c), A = anc(id), a = Object.keys(A), ext = (c.pre || []).filter(function (x) { return !by[x]; }), o = post[id] || [];
      var need = a.reduce(function (s, x) { return s + (Course.isDone(x) ? 0 : by[x].mins || 0); }, 0);
      var h = '<p class="pm-k">' + c.id + (D.lectures && c.lec ? ' · ' + Course.lec(c) : '') + ' · about ' + hrs(c.mins || 0) + (Course.isDone(id) ? ' · done' : '') + '</p><h3>' + esc(c.title) + '</h3><p>' + esc(c.sub || '') + '</p>';
      h += '<p class="pm-k">' + (p.length ? 'Builds on' : 'Needs no earlier chapter') + '</p>' + (p.length ? '<div class="pm-list">' + links(p) + '</div>' : '');
      if (ext.length) h += '<p class="pm-k">Also uses, from other courses</p><div class="pm-list">' + ext.map(function (x) { var e = D.external && D.external[x]; return e ? '<a href="' + Course.chUrl(e) + '">' + x + ' ' + esc(e.title) + (e.course ? ' <small>(Course ' + e.course + ')</small>' : '') + '</a>' : x; }).join('') + '</div>';
      if (a.length > p.length) h += '<p class="pm-note">The route from the top row: ' + a.length + ' chapters' + (need ? ', about ' + hrs(need) + ' not yet done' : ', all done') + '.</p>';
      h += '<p class="pm-k">' + (o.length ? 'Opens' : 'Opens no later chapter here') + '</p>' + (o.length ? '<div class="pm-list">' + links(o) + '</div>' : '');
      h += '<p><a class="pm-go" href="' + Course.chUrl(c) + '">Open ' + c.id + ' →</a></p>';
      det.innerHTML = h;
    }
    function paint() {
      var id = cur || pinned, A = id ? anc(id) : null, P = id ? {} : null, O = {}, H = hlOn != null ? hl[hlOn] : null, HS = {};
      if (id) { L.pre(by[id]).forEach(function (x) { P[x] = 1; }); (post[id] || []).forEach(function (x) { O[x] = 1; }); }
      if (H) H.ids.forEach(function (x, i) { HS[x] = i + 1; });
      chs.forEach(function (c) {
        var n = nodes[c.id], k = c.id;
        n.classList.toggle('sel', k === id);
        n.classList.toggle('pre', !!(P && P[k]));
        n.classList.toggle('anc', !!(A && A[k] && !P[k]));
        n.classList.toggle('post', !!O[k]);
        n.classList.toggle('inhl', !!HS[k]);
        n.classList.toggle('dim', id ? !(k === id || A[k] || O[k]) : (H ? !HS[k] : false));
        n.querySelector('.pm-ord').textContent = H && HS[k] && !H.course ? HS[k] : '';
      });
      var key = id ? 'c' + id : H ? 'h' + hlOn : '', fresh = key !== lastKey; lastKey = key;
      var top = id ? Object.keys(A).reduce(function (m, x) { return Math.min(m, L.row[x]); }, L.row[id]) : 0;
      svg.querySelectorAll('path[data-a]').forEach(function (e) {
        var a = e.getAttribute('data-a'), b = e.getAttribute('data-b'), cls = '', delay = 0;
        if (id) {
          cls = b === id ? 'k-pre' : a === id ? 'k-post' : '';
          // the links grow into the chapter, then out to what it opens
          delay = cls === 'k-post' ? 3 * STEP : 0;
        }
        e.setAttribute('class', cls);
        if (fresh) grow(e, cls ? delay : -1, 'url(#pm-' + (cls || 'def') + ')');
      });
      route(H, fresh);
      map.classList.toggle('focus', !!(id || H));
      detail(id);
    }
    map.addEventListener('pointerover', function (e) { var n = e.target.closest('.pm-node'); if (n && e.pointerType !== 'touch') { cur = n.getAttribute('data-id'); paint(); } });
    map.addEventListener('pointerleave', function () { cur = null; paint(); });
    map.addEventListener('focusin', function (e) { var n = e.target.closest('.pm-node'); if (n) { pinned = n.getAttribute('data-id'); paint(); } });
    // touch: the first tap selects, the second opens
    map.addEventListener('pointerdown', function (e) { map._touch = e.pointerType === 'touch'; });
    map.addEventListener('click', function (e) { var n = e.target.closest('.pm-node'); if (n && map._touch && pinned !== n.getAttribute('data-id')) { e.preventDefault(); pinned = n.getAttribute('data-id'); paint(); } });
    host.querySelectorAll('.pm-hl').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-hl'); hlOn = hlOn === i ? null : i; pinned = cur = null;
        host.querySelectorAll('.pm-hl').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-hl') === hlOn)); });
        paint();
      });
    });
    if (host._key) document.removeEventListener('keydown', host._key);
    host._key = function (e) { if (e.key === 'Escape') { pinned = cur = hlOn = null; host.querySelectorAll('.pm-hl').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); if (document.activeElement && map.contains(document.activeElement)) document.activeElement.blur(); paint(); } };
    document.addEventListener('keydown', host._key);
    if (host._ro) host._ro.disconnect();
    if (window.ResizeObserver) { host._ro = new ResizeObserver(edges); host._ro.observe(map); }
    edges();
  };
})();
