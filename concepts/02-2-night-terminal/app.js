/*
 * BayonSolution · Concept 2.2 · Night-Shift Dark Terminal
 * Page behaviour: rail + drawer + scroll-spy, scan-reveal, cursor spotlight, local Khmer/English copy,
 * inline-SVG charts A/B/C (hover + keyboard crosshair), the three simulators, rule tests, offline drill, contact form.
 * Depends on window.BAYON_CONFIG, window.BAYON_2X_I18N and window.BAYON_2X_ENGINE (loaded before this file).
 */
(function () {
  'use strict';

  var doc = document;
  var html = doc.documentElement;
  var I18N = window.BAYON_2X_I18N;
  var ENG = window.BAYON_2X_ENGINE;
  var CFG = window.BAYON_CONFIG || {};
  var PAGE = (doc.body && doc.body.getAttribute('data-page')) || 'index.html';

  /* ------------------------------------------------------------------ helpers */

  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function lang() { return I18N ? I18N.getLang() : 'km'; }
  function other() { return lang() === 'km' ? 'en' : 'km'; }
  function L(km, en) { return lang() === 'km' ? km : en; }
  function t(key, vars, l) { return I18N ? I18N.t(key, vars, l) : key; }
  function bi(key, vars) { return t(key, vars, 'km') + ' / ' + t(key, vars, 'en'); }
  function usd(n) { return I18N ? I18N.formatUsd(n) : '$' + Number(n).toFixed(2); }
  function khr(n) { return I18N ? I18N.formatKhrAmount(n) : String(Math.round(n)) + ' \u17DB'; }
  function rate() { return ENG ? ENG.getRate() : (CFG.khrRate || 4050); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function name2(item) { return lang() === 'km' ? item.nameKm : item.nameEn; }
  function nameAlt(item) { return lang() === 'km' ? item.nameEn : item.nameKm; }
  function setStatus(el, text, tone) {
    if (!el) return;
    el.textContent = text || '';
    if (tone) el.setAttribute('data-tone', tone); else el.removeAttribute('data-tone');
  }
  function fine() {
    return window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }
  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* page-local copy: [data-km]/[data-en], [data-km-aria], [data-km-ph] */
  function applyLocal(root) {
    var l = lang();
    var scope = root || doc;
    $$('[data-km]', scope).forEach(function (el) {
      var v = el.getAttribute('data-' + l);
      if (v != null && el.textContent !== v) el.textContent = v;
    });
    $$('[data-km-aria]', scope).forEach(function (el) {
      var v = el.getAttribute('data-' + l + '-aria');
      if (v != null) el.setAttribute('aria-label', v);
    });
    $$('[data-km-ph]', scope).forEach(function (el) {
      var v = el.getAttribute('data-' + l + '-ph');
      if (v != null) el.setAttribute('placeholder', v);
    });
  }

  /* ------------------------------------------------------------------ shell */

  function initClock() {
    var nodes = $$('[data-night-clock]');
    if (!nodes.length) return;
    function tick() {
      var txt;
      try {
        txt = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Phnom_Penh', hour: '2-digit', minute: '2-digit' });
      } catch (e) {
        var d = new Date();
        txt = pad(d.getHours()) + ':' + pad(d.getMinutes());
      }
      nodes.forEach(function (n) { if (n.textContent !== txt) n.textContent = txt; });
    }
    tick();
    setInterval(tick, 15000);
  }

  var spyUpdate = function () {};

  function initRail() {
    var btn = $('[data-rail-toggle]');
    if (btn) {
      var sync = function () {
        var collapsed = html.getAttribute('data-rail') === 'collapsed';
        btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      };
      sync();
      btn.addEventListener('click', function () {
        var collapsed = html.getAttribute('data-rail') === 'collapsed';
        if (collapsed) html.removeAttribute('data-rail'); else html.setAttribute('data-rail', 'collapsed');
        try { localStorage.setItem('bayon22_rail', collapsed ? 'open' : 'collapsed'); } catch (e) { /* ignore */ }
        sync();
        spyUpdate(true);
      });
    }
  }

  function initDrawer() {
    var drawer = $('#drawer');
    var openBtn = $('[data-drawer-open]');
    if (!drawer || !openBtn) return;
    var panel = $('.drawer-panel', drawer);
    var closeTimer = null;
    function focusables() {
      return $$('a[href], button:not([disabled])', panel).filter(function (el) { return el.offsetParent !== null; });
    }
    function open() {
      clearTimeout(closeTimer);
      drawer.hidden = false;
      doc.body.style.overflow = 'hidden';
      openBtn.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function () {
        drawer.classList.add('open');
        var f = focusables();
        if (f.length) f[0].focus();
      });
    }
    function close(returnFocus) {
      drawer.classList.remove('open');
      doc.body.style.overflow = '';
      openBtn.setAttribute('aria-expanded', 'false');
      closeTimer = setTimeout(function () { drawer.hidden = true; }, reduced() ? 0 : 230);
      if (returnFocus) openBtn.focus();
    }
    openBtn.addEventListener('click', open);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-drawer-close]')) close(!e.target.closest('a'));
    });
    doc.addEventListener('keydown', function (e) {
      if (drawer.hidden) return;
      if (e.key === 'Escape') { close(true); return; }
      if (e.key === 'Tab') {
        var f = focusables();
        if (!f.length) return;
        var first = f[0];
        var last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) {
      if (m.matches && !drawer.hidden) close(false);
    });
  }

  function initSpy() {
    var list = $('[data-spy-list]');
    var links = $$('[data-spy-link]');
    var ind = list ? $('.spy-ind', list) : null;
    var sections = $$('main section[id]');
    if (!list || !links.length || !sections.length) return;
    var current = null;
    var raf = 0;

    function place(link) {
      if (!ind || !link) return;
      ind.style.height = link.offsetHeight + 'px';
      ind.style.transform = 'translateY(' + link.offsetTop + 'px)';
    }
    function compute(force) {
      raf = 0;
      var line = window.innerHeight * 0.38;
      var active = sections[0];
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= line) active = s;
      });
      if (window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 4) active = sections[sections.length - 1];
      if (active.id === current && !force) return;
      current = active.id;
      links.forEach(function (a) {
        var on = a.getAttribute('data-spy-link') === current;
        if (on) { a.setAttribute('aria-current', 'location'); place(a); } else a.removeAttribute('aria-current');
      });
    }
    spyUpdate = compute;
    function schedule() { if (!raf) raf = requestAnimationFrame(function () { compute(false); }); }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', function () { compute(true); });
    compute(true);
  }

  function initReveal() {
    var els = $$('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || reduced()) {
      els.forEach(function (e) { e.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
    window.addEventListener('beforeprint', function () {
      els.forEach(function (e) { e.classList.add('is-in'); });
    });
  }

  function initSpotlight() {
    if (!fine()) return;
    var raf = 0;
    var last = null;
    doc.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      var el = e.target.closest ? e.target.closest('.lit') : null;
      if (!el) return;
      last = { el: el, x: e.clientX, y: e.clientY };
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = last.el.getBoundingClientRect();
        last.el.style.setProperty('--mx', (last.x - r.left) + 'px');
        last.el.style.setProperty('--my', (last.y - r.top) + 'px');
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ charts */

  var chartUid = 0;
  var SVGNS = 'http://www.w3.org/2000/svg';

  function boxWidth(box) {
    var w = box.clientWidth;
    return w > 40 ? w : 560;
  }
  function niceMax(v) {
    var step = v > 400 ? 100 : v > 150 ? 50 : 25;
    return Math.max(step * 2, Math.ceil((v * 1.1) / step) * step);
  }

  /* ---------- Chart A: hourly sales, line-area with crosshair ---------- */
  function ensureA(box) {
    if (box.__a) return box.__a;
    var id = 'a' + (++chartUid);
    box.innerHTML =
      '<div class="readout" data-ro></div>' +
      '<div class="cht">' +
      '<div class="cht-focus" tabindex="0" role="group" aria-roledescription="chart" data-focus>' +
      '<svg role="presentation" focusable="false" data-svg></svg></div>' +
      '<div class="tip" data-tip></div></div>' +
      '<div class="legend" data-legend></div>' +
      '<p class="sr-only" aria-live="polite" data-live></p>';
    var a = {
      id: id, idx: -1, shown: false, first: true, w: 0,
      ro: $('[data-ro]', box), svg: $('[data-svg]', box), tip: $('[data-tip]', box),
      focus: $('[data-focus]', box), legend: $('[data-legend]', box), live: $('[data-live]', box),
      geo: null, data: null
    };
    box.__a = a;

    function idxFromEvent(e) {
      var r = a.svg.getBoundingClientRect();
      var x = e.clientX - r.left;
      var g = a.geo;
      var i = Math.round((x - g.l) / g.step);
      return Math.max(0, Math.min(g.n - 1, i));
    }
    a.svg.addEventListener('pointermove', function (e) { if (a.geo) show(idxFromEvent(e), false); });
    a.svg.addEventListener('pointerdown', function (e) { if (a.geo) show(idxFromEvent(e), false); });
    a.svg.addEventListener('pointerleave', function () { if (doc.activeElement !== a.focus) hide(); });
    a.focus.addEventListener('focus', function () {
      if (!a.geo) return;
      var start = a.idx >= 0 ? a.idx : peakIdx();
      show(start, false);
    });
    a.focus.addEventListener('blur', function () { hide(); });
    a.focus.addEventListener('keydown', function (e) {
      if (!a.geo) return;
      var i = a.idx >= 0 ? a.idx : peakIdx();
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') i = Math.min(a.geo.n - 1, i + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') i = Math.max(0, i - 1);
      else if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = a.geo.n - 1;
      else return;
      e.preventDefault();
      show(i, true);
    });

    function peakIdx() {
      var p = a.data.points;
      for (var k = 0; k < p.length; k++) if (p[k].isPeak) return k;
      return 0;
    }
    function pointText(p) {
      return t('charts.a.tooltip', {
        hour: p.hour, usd: usd(p.usd), khr: khr(p.khr), orders: t('charts.a.orders', { n: p.orders })
      });
    }
    function show(i, announce) {
      a.idx = i;
      a.shown = true;
      paintSelection();
      if (announce) {
        var p = a.data.points[i];
        a.live.textContent = t('charts.a.aria', { hour: p.hour, usd: usd(p.usd), khr: khr(p.khr), orders: t('charts.a.orders', { n: p.orders }) });
      }
    }
    function hide() {
      a.shown = false;
      paintSelection();
    }
    a.paint = paintSelection;
    function paintSelection() {
      var cross = a.svg.querySelector('[data-cross]');
      if (!cross || !a.data) return;
      var d = a.data;
      if (a.shown && a.idx >= 0) {
        var p = d.points[a.idx];
        var x = a.geo.l + a.idx * a.geo.step;
        var y = a.geo.y(p.usd);
        cross.setAttribute('opacity', '1');
        var line = cross.querySelector('line');
        line.setAttribute('x1', x); line.setAttribute('x2', x);
        var dot = cross.querySelector('circle');
        dot.setAttribute('cx', x); dot.setAttribute('cy', y);
        a.tip.textContent = pointText(p);
        a.tip.classList.add('on');
        var w = a.w;
        var tx = Math.max(90, Math.min(w - 90, x));
        a.tip.style.transform = 'translate(' + (tx - 80) + 'px,' + Math.max(4, y - 46) + 'px)';
        a.ro.innerHTML = '<span class="hl">' + esc(p.hour) + '</span><b>' + esc(usd(p.usd)) + '</b><span>' + esc(khr(p.khr)) + '</span><span>' + esc(t('charts.a.orders', { n: p.orders })) + '</span>' +
          (p.isRush ? '<span style="color:var(--emerald)">' + esc(L('ម៉ោងប្រញាប់', 'Rush hour')) + '</span>' : '');
      } else {
        cross.setAttribute('opacity', '0');
        a.tip.classList.remove('on');
        a.ro.innerHTML = '<span>' + esc(t('charts.a.peak')) + ' <b class="hl">' + esc(d.peakHour) + '</b></span><b>' + esc(usd(d.totalUsd)) + '</b><span>' + esc(khr(d.totalKhr)) + '</span>' +
          '<span style="color:var(--emerald)">' + esc(L('ផ្ទាល់', 'Live')) + ' +' + esc(usd(d.liveUsd)) + ' · ' + esc(t('charts.a.orders', { n: d.liveOrders })) + '</span>';
      }
    }
    return a;
  }

  function renderA(box) {
    var a = ensureA(box);
    var d = ENG.getChartAData();
    a.data = d;
    var W = Math.round(boxWidth(box));
    var H = W < 480 ? 220 : 280;
    var m = { l: W < 480 ? 44 : 52, r: 14, t: 18, b: 30 };
    var n = d.points.length;
    var iw = W - m.l - m.r;
    var ih = H - m.t - m.b;
    var yMax = niceMax(d.maxUsd);
    var step = n > 1 ? iw / (n - 1) : iw;
    function y(v) { return m.t + ih * (1 - v / yMax); }
    function x(i) { return m.l + i * step; }
    a.geo = { l: m.l, step: step, n: n, y: y };
    a.w = W;
    var uid = a.id;
    var s = '';
    s += '<defs><linearGradient id="g' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38BDF8" stop-opacity="0.34"/><stop offset="1" stop-color="#38BDF8" stop-opacity="0"/></linearGradient>' +
      '<filter id="f' + uid + '" x="-5%" y="-30%" width="110%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>';
    for (var k = 0; k <= 4; k++) {
      var gv = (yMax / 4) * k;
      s += '<line class="gl" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y(gv) + '" y2="' + y(gv) + '"/>' +
        '<text class="ax" x="' + (m.l - 8) + '" y="' + (y(gv) + 4) + '" text-anchor="end">$' + Math.round(gv) + '</text>';
    }
    var line = '';
    d.points.forEach(function (p, i) { line += (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.usd).toFixed(1); });
    var area = line + 'L' + x(n - 1).toFixed(1) + ' ' + y(0) + 'L' + x(0).toFixed(1) + ' ' + y(0) + 'Z';
    d.points.forEach(function (p, i) {
      if (p.isRush) {
        s += '<rect x="' + (x(i) - step / 2) + '" y="' + m.t + '" width="' + step + '" height="' + ih + '" fill="#22C55E" opacity="0.07"/>';
        s += '<text class="ax" x="' + x(i) + '" y="' + (m.t - 5) + '" text-anchor="middle" style="fill:#22C55E">' + esc(L('ម៉ោងប្រញាប់', 'RUSH')) + '</text>';
      }
    });
    var first = a.first ? ' first' : '';
    s += '<path d="' + area + '" fill="url(#g' + uid + ')"/>';
    s += '<path class="line-draw' + first + '" pathLength="1" d="' + line + '" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" opacity="0.42" filter="url(#f' + uid + ')"/>';
    s += '<path class="line-draw' + first + '" pathLength="1" d="' + line + '" fill="none" stroke="#38BDF8" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round"/>';
    d.points.forEach(function (p, i) {
      var stroke = p.isRush ? '#22C55E' : '#38BDF8';
      s += '<circle cx="' + x(i) + '" cy="' + y(p.usd) + '" r="' + (p.isRush ? 5 : 3.5) + '" fill="#090A0C" stroke="' + stroke + '" stroke-width="2"/>';
      var showLabel = n <= 6 || i % (W < 480 ? 2 : 1) === 0 || p.isRush;
      if (showLabel) s += '<text class="ax' + (p.isRush ? '' : '') + '" x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(p.hour) + '</text>';
    });
    s += '<g data-cross opacity="0" pointer-events="none"><line class="cross-line" x1="0" x2="0" y1="' + m.t + '" y2="' + (H - m.b) + '"/><circle r="6" fill="#38BDF8" stroke="#090A0C" stroke-width="2"/></g>';
    s += '<rect x="' + m.l + '" y="' + m.t + '" width="' + iw + '" height="' + ih + '" fill="transparent"/>';
    a.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    a.svg.setAttribute('width', W);
    a.svg.setAttribute('height', H);
    a.svg.innerHTML = s;
    a.first = false;
    a.focus.setAttribute('aria-label', t('charts.a.title') + '. ' + t('charts.a.desc'));
    a.legend.innerHTML =
      '<span><i style="background:#38BDF8"></i>USD</span>' +
      '<span><i style="background:#22C55E"></i>' + esc(L('ម៉ោងប្រញាប់ 18:00', 'Rush hour 18:00')) + '</span>' +
      '<span class="muted">1 USD = ' + rate().toLocaleString('en-US') + ' \u17DB</span>';
    a.paint();
  }

  /* ---------- Chart B: before vs after comparison ---------- */
  function ensureB(box) {
    if (box.__b) return box.__b;
    box.innerHTML =
      '<div class="readout" data-ro></div>' +
      '<div class="cht"><svg role="group" data-svg></svg></div>' +
      '<div class="legend" data-legend></div>';
    var b = { first: true, ro: $('[data-ro]', box), svg: $('[data-svg]', box), legend: $('[data-legend]', box), data: null, sel: -1 };
    box.__b = b;
    function pick(e) {
      var g = e.target.closest ? e.target.closest('.bar-row') : null;
      return g ? Number(g.getAttribute('data-i')) : -1;
    }
    b.svg.addEventListener('pointerover', function (e) { var i = pick(e); if (i >= 0) { b.sel = i; b.paint(); } });
    b.svg.addEventListener('pointerleave', function () { if (!b.svg.contains(doc.activeElement)) { b.sel = -1; b.paint(); } });
    b.svg.addEventListener('focusin', function (e) { var i = pick(e); if (i >= 0) { b.sel = i; b.paint(); } });
    b.svg.addEventListener('focusout', function () { b.sel = -1; b.paint(); });
    b.paint = function () {
      var d = b.data;
      if (!d) return;
      $$('.bar-row', b.svg).forEach(function (g) { g.classList.toggle('on', Number(g.getAttribute('data-i')) === b.sel); });
      if (b.sel >= 0) {
        var c = d.categories[b.sel];
        b.ro.innerHTML = '<span class="hl">' + esc(t('charts.b.' + c.key)) + '</span><span>' + esc(L('មុន', 'Before')) + ' <b>' + esc(usd(c.beforeUsd)) + '</b> (' + esc(khr(c.beforeKhr)) + ')</span><span>' + esc(L('ក្រោយ', 'After')) + ' <b>' + esc(usd(c.afterUsd)) + '</b></span><span style="color:var(--emerald)">' + esc(L('សន្សំ', 'Saved')) + ' ' + esc(usd(c.savedUsd)) + '</span>';
      } else {
        b.ro.innerHTML = '<span>' + esc(usd(d.totalBeforeUsd)) + ' → <b style="color:var(--emerald)">' + esc(usd(d.totalAfterUsd)) + '</b></span><span style="color:var(--emerald)">−' + d.reductionPct + '%</span><span style="color:var(--amber)">' + esc(t('solutions.chartB.blocked', { n: d.blocked.total })) + '</span>';
      }
    };
    return b;
  }

  function renderB(box) {
    var b = ensureB(box);
    var d = ENG.getChartBData();
    b.data = d;
    var W = Math.round(boxWidth(box));
    var rowH = 70;
    var H = d.categories.length * rowH + 26;
    var barMax = W - 84;
    var s = '';
    d.categories.forEach(function (c, i) {
      var y0 = i * rowH;
      var wb = Math.max(2, (barMax * c.beforeUsd) / d.maxUsd);
      var wa = Math.max(2, (barMax * c.afterUsd) / d.maxUsd);
      var label = t('charts.b.' + c.key);
      var al = label + ': ' + t('charts.b.before') + ' ' + usd(c.beforeUsd) + ', ' + t('charts.b.after') + ' ' + usd(c.afterUsd) + ', ' + L('សន្សំ', 'saved') + ' ' + usd(c.savedUsd);
      s += '<g class="bar-row" tabindex="0" role="img" data-i="' + i + '" aria-label="' + esc(al) + '">' +
        '<rect class="bar-hi" x="-6" y="' + (y0 - 4) + '" width="' + (W + 12) + '" height="' + (rowH - 4) + '" rx="6"/>' +
        '<text class="ax ax-strong" x="0" y="' + (y0 + 12) + '" style="font-size:12px">' + esc(label) + '</text>' +
        '<rect class="' + (b.first ? 'bar-grow' : '') + '" x="0" y="' + (y0 + 20) + '" width="' + wb.toFixed(1) + '" height="14" rx="3" fill="#F59E0B"/>' +
        '<text class="ax" x="' + (wb + 8).toFixed(1) + '" y="' + (y0 + 31) + '">' + esc(usd(c.beforeUsd)) + '</text>' +
        '<rect class="' + (b.first ? 'bar-grow' : '') + '" x="0" y="' + (y0 + 40) + '" width="' + wa.toFixed(1) + '" height="14" rx="3" fill="#22C55E"/>' +
        '<text class="ax" x="' + (wa + 8).toFixed(1) + '" y="' + (y0 + 51) + '">' + esc(usd(c.afterUsd)) + '</text>' +
        '</g>';
    });
    s += '<text class="ax" x="0" y="' + (H - 4) + '">' + esc(t('charts.b.axisUsd')) + '</text>';
    b.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    b.svg.setAttribute('aria-label', t('charts.b.title'));
    b.svg.innerHTML = s;
    b.first = false;
    b.legend.innerHTML = '<span><i style="background:#F59E0B"></i>' + esc(t('charts.b.before')) + '</span><span><i style="background:#22C55E"></i>' + esc(t('charts.b.after')) + '</span>';
    b.paint();
  }

  /* ---------- Chart C: loan ring + stock bar ---------- */
  function ensureC(box) {
    if (box.__c) return box.__c;
    box.innerHTML =
      '<div class="readout" data-ro></div>' +
      '<div class="grid gap-6 sm:grid-cols-2 items-center">' +
      '<div class="cht" style="max-width:220px;margin:0 auto;width:100%"><svg viewBox="0 0 180 180" role="group" data-ring></svg></div>' +
      '<div class="grid gap-4"><div class="cht"><svg role="group" data-stock></svg></div><ul class="chips" data-low></ul></div></div>' +
      '<div class="legend" data-legend></div>';
    var c = { first: true, ro: $('[data-ro]', box), ring: $('[data-ring]', box), stock: $('[data-stock]', box), low: $('[data-low]', box), legend: $('[data-legend]', box), data: null, sel: '' };
    box.__c = c;
    function pick(e) {
      var g = e.target.closest ? e.target.closest('.seg-arc') : null;
      return g ? g.getAttribute('data-k') : '';
    }
    [c.ring, c.stock].forEach(function (svg) {
      svg.addEventListener('pointerover', function (e) { var k = pick(e); if (k) { c.sel = k; c.paint(); } });
      svg.addEventListener('pointerleave', function () { c.sel = ''; c.paint(); });
      svg.addEventListener('focusin', function (e) { var k = pick(e); if (k) { c.sel = k; c.paint(); } });
      svg.addEventListener('focusout', function () { c.sel = ''; c.paint(); });
    });
    c.paint = function () {
      var d = c.data;
      if (!d) return;
      var txt;
      if (c.sel === 'onTime') txt = '<span style="color:var(--emerald)">' + esc(t('charts.c.onTime')) + '</span><b>' + esc(t('charts.c.loans', { n: d.loan.onTime })) + '</b>';
      else if (c.sel === 'overdue') txt = '<span style="color:var(--alert-ink)">' + esc(t('charts.c.overdue')) + '</span><b>' + esc(t('charts.c.loans', { n: d.loan.overdue })) + '</b><span>' + d.loan.overduePct + '%</span>';
      else if (c.sel === 'low') txt = '<span style="color:var(--amber)">' + esc(t('charts.c.lowStock')) + '</span><b>' + esc(t('charts.c.lowStockCount', { n: d.stock.lowCount })) + '</b>';
      else if (c.sel === 'healthy') txt = '<span style="color:var(--emerald)">' + esc(L('ស្តុកគ្រប់គ្រាន់', 'Healthy stock')) + '</span><b>' + esc(t('charts.c.lowStockCount', { n: d.stock.healthyCount })) + '</b>';
      else txt = '<span style="color:var(--emerald)">' + esc(t('charts.c.onTime')) + ' <b>' + d.loan.onTime + '</b></span><span style="color:var(--alert-ink)">' + esc(t('charts.c.overdue')) + ' <b>' + d.loan.overdue + '</b></span><span style="color:var(--amber)">' + esc(t('charts.c.lowStock')) + ' <b>' + d.stock.lowCount + '</b></span>';
      c.ro.innerHTML = txt;
    };
    return c;
  }

  function renderC(box) {
    var c = ensureC(box);
    var d = ENG.getChartCData();
    c.data = d;
    var R = 64;
    var C = 2 * Math.PI * R;
    var total = Math.max(1, d.loan.total);
    var gap = d.loan.overdue > 0 && d.loan.onTime > 0 ? 4 : 0;
    var onLen = Math.max(0, (C * d.loan.onTime) / total - gap);
    var odLen = Math.max(0, (C * d.loan.overdue) / total - gap);
    var fade = c.first ? ' style="animation:fadeIn 700ms ease both"' : '';
    var s = '<circle cx="90" cy="90" r="' + R + '" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="16"/>';
    s += '<g class="seg-arc" tabindex="0" role="img" data-k="onTime" aria-label="' + esc(t('charts.c.onTime') + ': ' + t('charts.c.loans', { n: d.loan.onTime })) + '"' + fade + '><circle cx="90" cy="90" r="' + R + '" fill="none" stroke="#22C55E" stroke-width="16" stroke-dasharray="' + onLen.toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(-90 90 90)"/></g>';
    s += '<g class="seg-arc" tabindex="0" role="img" data-k="overdue" aria-label="' + esc(t('charts.c.overdue') + ': ' + t('charts.c.loans', { n: d.loan.overdue })) + '"' + fade + '><circle cx="90" cy="90" r="' + R + '" fill="none" stroke="#EF4444" stroke-width="16" stroke-dasharray="' + odLen.toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-((C * d.loan.onTime) / total)).toFixed(2) + '" transform="rotate(-90 90 90)"/></g>';
    s += '<text x="90" y="92" text-anchor="middle" style="font-family:\'JetBrains Mono\',monospace;font-size:24px;fill:#F4F6F8">' + d.loan.overduePct + '%</text>';
    s += '<text x="90" y="112" text-anchor="middle" class="ax">' + esc(t('charts.c.overdue')) + '</text>';
    c.ring.setAttribute('aria-label', t('charts.c.aria', { onTime: d.loan.onTime, overdue: d.loan.overdue, low: d.stock.lowCount }));
    c.ring.innerHTML = s;

    var W = Math.max(160, Math.round((box.clientWidth > 520 ? box.clientWidth / 2 - 24 : box.clientWidth) || 260));
    var tot = Math.max(1, d.stock.total);
    var wl = (W * d.stock.lowCount) / tot;
    var wh = W - wl;
    var sg = '<text class="ax" x="0" y="12">' + esc(t('charts.c.lowStock')) + ' ≤ ' + d.stock.threshold + '</text>' +
      '<g class="seg-arc" tabindex="0" role="img" data-k="healthy" aria-label="' + esc(L('ស្តុកគ្រប់គ្រាន់', 'Healthy stock') + ': ' + d.stock.healthyCount) + '"><rect x="0" y="22" width="' + Math.max(0, wh - (wl > 0 ? 3 : 0)).toFixed(1) + '" height="22" rx="4" fill="#22C55E"/></g>' +
      (wl > 0 ? '<g class="seg-arc" tabindex="0" role="img" data-k="low" aria-label="' + esc(t('charts.c.lowStock') + ': ' + d.stock.lowCount) + '"><rect x="' + wh.toFixed(1) + '" y="22" width="' + wl.toFixed(1) + '" height="22" rx="4" fill="#F59E0B"/></g>' : '') +
      '<text class="ax" x="0" y="62">' + d.stock.healthyCount + ' / ' + d.stock.total + '</text>' +
      '<text class="ax" x="' + W + '" y="62" text-anchor="end" style="fill:#F59E0B">' + esc(t('charts.c.lowStockCount', { n: d.stock.lowCount })) + '</text>';
    c.stock.setAttribute('viewBox', '0 0 ' + W + ' 68');
    c.stock.setAttribute('aria-label', t('charts.c.lowStock'));
    c.stock.innerHTML = sg;
    c.low.innerHTML = d.stock.lowItems.map(function (it) {
      return '<li class="badge badge-warn">' + esc(name2(it)) + ' · ' + it.stock + '</li>';
    }).join('');
    c.legend.innerHTML = '<span><i style="background:#22C55E"></i>' + esc(t('charts.c.onTime')) + '</span><span><i style="background:#EF4444"></i>' + esc(t('charts.c.overdue')) + '</span><span><i style="background:#F59E0B"></i>' + esc(t('charts.c.lowStock')) + '</span>';
    c.first = false;
    c.paint();
  }

  /* ---------- KPI tiles ---------- */
  var kpiPrev = {};
  function renderKpis() {
    var els = $$('[data-kpi]');
    if (!els.length || !ENG) return;
    var A = ENG.getChartAData();
    var B = ENG.getChartBData();
    var C = ENG.getChartCData();
    var S = ENG.getState();
    var vals = {
      totalUsd: usd(A.totalUsd),
      totalKhr: khr(A.totalKhr),
      orders: String(A.totalOrders),
      blocked: String(B.blocked.total),
      queued: String(S.retail.offlineQueue.length),
      overdue: String(C.loan.overdue),
      reduction: B.reductionPct + '%',
      saved: usd(B.savedUsd),
      pinFailures: String(B.blocked.pinFailures)
    };
    els.forEach(function (el) {
      var k = el.getAttribute('data-kpi');
      var v = vals[k];
      if (v == null) return;
      if (el.textContent !== v) {
        var changed = kpiPrev[k] != null && kpiPrev[k] !== v;
        el.textContent = v;
        if (changed && !reduced()) {
          el.classList.remove('tick');
          void el.offsetWidth;
          el.classList.add('tick');
        }
      }
      kpiPrev[k] = v;
    });
  }

  function renderCharts() {
    if (!ENG) return;
    $$('[data-chart="a"]').forEach(renderA);
    $$('[data-chart="b"]').forEach(renderB);
    $$('[data-chart="c"]').forEach(renderC);
    renderKpis();
  }

  function initChartResize() {
    var boxes = $$('[data-chart]');
    if (!boxes.length || !('ResizeObserver' in window)) return;
    var timer = 0;
    var widths = new Map();
    var ro = new ResizeObserver(function (entries) {
      var changed = false;
      entries.forEach(function (en) {
        var w = Math.round(en.contentRect.width);
        if (widths.get(en.target) !== w) { widths.set(en.target, w); changed = true; }
      });
      if (!changed) return;
      clearTimeout(timer);
      timer = setTimeout(renderCharts, 80);
    });
    boxes.forEach(function (b) { ro.observe(b); });
  }

  /* ------------------------------------------------------------------ receipts */

  function receiptHtml(r, animate) {
    if (!r) return '<div class="receipt-empty">' + esc(t('receipt.empty')) + '</div>';
    var rt = r.rate || rate();
    var h = '<article class="receipt' + (animate ? ' print-in' : '') + '" aria-label="' + esc(bi('receipt.title')) + ' ' + esc(r.id) + '">';
    h += '<div class="rc-c"><div class="rc-h">' + esc(t('receipt.shop', null, 'km')) + '</div><div class="rc-h">' + esc(t('receipt.shop', null, 'en')) + '</div>';
    h += '<div class="rc-sub">' + esc(bi('receipt.address')) + '</div></div><hr class="rc-sep">';
    h += '<div class="rc-row"><span>' + esc(bi('receipt.order')) + '</span><span>' + esc(r.id) + '</span></div>';
    h += '<div class="rc-row"><span>' + esc(bi('receipt.date')) + '</span><span>' + esc(r.timeLabel) + '</span></div>';
    h += '<div class="rc-row"><span>' + esc(bi('receipt.cashier')) + '</span><span>' + (r.type === 'coffee' ? 'C-01' : 'N-02') + '</span></div><hr class="rc-sep">';
    r.lines.forEach(function (ln) {
      h += '<div class="rc-line"><div>' + esc(ln.nameKm) + '</div><div class="rc-sub">' + esc(ln.nameEn) + '</div>';
      if (ln.size && ln.ice != null) {
        h += '<div class="rc-sub">' + esc(t('receipt.size', null, 'km') + ' ' + ln.size + ' · ' + t('receipt.ice', null, 'km') + ' ' + ln.ice + ' · ' + t('receipt.sugar', null, 'km') + ' ' + ln.sugar) + '</div>';
        h += '<div class="rc-sub">' + esc('Size ' + ln.size + ' · Ice ' + ln.ice + ' · Sugar ' + ln.sugar) + '</div>';
      }
      h += '<div class="rc-row"><span>' + ln.qty + ' × ' + esc(usd(ln.unitUsd)) + '</span><span>' + esc(usd(ln.lineUsd)) + '</span></div></div>';
    });
    h += '<hr class="rc-sep">';
    h += '<div class="rc-row"><span>' + esc(bi('receipt.subtotal')) + '</span><span>' + esc(usd(r.subtotalUsd)) + '</span></div>';
    if (r.discountUsd > 0) h += '<div class="rc-row"><span>' + esc(bi('receipt.discount')) + ' ' + r.discountPct + '%</span><span>-' + esc(usd(r.discountUsd)) + '</span></div>';
    h += '<div class="rc-row rc-total"><span>' + esc(bi('receipt.total')) + '</span><span>' + esc(usd(r.totalUsd)) + '</span></div>';
    h += '<div class="rc-row"><span>' + esc(bi('receipt.totalKhr')) + '</span><span>' + esc(khr(r.totalKhr)) + '</span></div>';
    h += '<div class="rc-row rc-sub"><span>' + esc(bi('receipt.rounding')) + '</span><span>' + (r.roundingKhr >= 0 ? '+' : '-') + esc(String(Math.abs(Math.round(r.roundingKhr))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')) + ' \u17DB</span></div>';
    h += '<div class="rc-sub">' + esc(t('receipt.rate', { rate: String(rt).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }, 'km')) + '</div>';
    h += '<div class="rc-sub">' + esc(t('receipt.rate', { rate: String(rt).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }, 'en')) + '</div><hr class="rc-sep">';
    h += '<div class="rc-row"><span>' + esc(bi('receipt.payment')) + '</span><span>' + esc(r.paymentMethod === 'khqr' ? 'Bakong KHQR' : bi('receipt.cash')) + '</span></div>';
    if (r.paymentMethod === 'khqr') {
      h += '<div class="rc-row rc-sub"><span>' + esc(t('khqr.ref', null, 'km') + ' / ' + t('khqr.ref', null, 'en')) + '</span><span>' + esc(r.khqrRef || '-') + '</span></div>';
    } else {
      h += '<div class="rc-row"><span>' + esc(bi('receipt.tendered')) + '</span><span>' + esc(usd(r.tenderUsd) + (r.tenderKhr ? ' + ' + khr(r.tenderKhr) : '')) + '</span></div>';
      if (r.changeKhr > 0) h += '<div class="rc-row"><span>' + esc(bi('receipt.change')) + '</span><span>' + esc(khr(r.changeKhr)) + '</span></div>';
    }
    if (r.managerApproved) h += '<div class="rc-sub">' + esc('PIN 4050 ✓ ' + L('', '')) + '</div>';
    if (r.status === 'queued') h += '<div class="rc-c" style="margin-top:8px"><span class="rc-stamp">' + esc(bi('receipt.queued')) + '</span></div>';
    h += '<hr class="rc-sep"><div class="rc-c rc-sub">' + esc(t('receipt.thanks', null, 'km')) + '<br>' + esc(t('receipt.thanks', null, 'en')) + '</div></article>';
    return h;
  }

  function initPrint() {
    doc.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-print]') : null;
      if (!b) return;
      var box = doc.getElementById(b.getAttribute('data-print'));
      var rc = box && $('.receipt', box);
      if (!rc) return;
      rc.classList.add('receipt-printing');
      doc.body.classList.add('printing-receipt');
      var done = function () {
        rc.classList.remove('receipt-printing');
        doc.body.classList.remove('printing-receipt');
        window.removeEventListener('afterprint', done);
      };
      window.addEventListener('afterprint', done);
      window.print();
    });
  }

  /* ------------------------------------------------------------------ demos */

  var D = { status: { coffee: null, retail: null }, rid: { coffee: null, retail: null }, pinShown: false, prevKhqr: 'idle' };

  function statusText(st) {
    if (!st) return '';
    if (st.key) return t(st.key, st.vars);
    return L(st.km, st.en);
  }

  function renderStatuses() {
    setStatus($('#coffee-status'), statusText(D.status.coffee), D.status.coffee && D.status.coffee.tone);
    setStatus($('#retail-status'), statusText(D.status.retail), D.status.retail && D.status.retail.tone);
  }

  function lineMods(l) {
    if (l.ice == null) return '';
    return l.size + ' · ' + t('demos.coffee.ice') + ' ' + l.ice + ' · ' + t('demos.coffee.sugar') + ' ' + l.sugar;
  }

  /* ---------- coffee ---------- */
  function renderCoffeeMenu(S) {
    var box = $('#coffee-menu');
    if (!box) return;
    box.innerHTML = S.coffee.items.map(function (it) {
      return '<button type="button" class="tile" data-add="' + esc(it.id) + '"><span><span class="tile-name">' + esc(name2(it)) + '</span><br><span class="tile-alt">' + esc(nameAlt(it)) + '</span></span>' +
        '<span class="tile-foot"><span class="tile-price num">' + esc(usd(it.priceUsd)) + '</span></span></button>';
    }).join('');
  }

  function renderCoffee(S) {
    var panel = $('#panel-coffee');
    if (!panel) return;
    var c = S.coffee;
    var T = S.derived.coffee;
    $$('[data-mod-group]', panel).forEach(function (g) {
      var key = g.getAttribute('data-mod-group');
      $$('[data-val]', g).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-val') === c.draft[key] ? 'true' : 'false'); });
    });
    $$('[data-pay]', panel).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pay') === c.paymentMethod ? 'true' : 'false'); });
    var cash = c.paymentMethod === 'cash';
    $('#cash-fields').hidden = !cash;
    var cart = $('#coffee-cart');
    if (!c.cart.length) cart.innerHTML = '<p class="empty">' + esc(t('demos.coffee.empty')) + '</p>';
    else cart.innerHTML = c.cart.map(function (l) {
      return '<div class="line"><div><div class="line-name">' + esc(name2(l)) + '</div>' + (l.ice != null ? '<div class="line-mods">' + esc(lineMods(l)) + '</div>' : '') + '</div>' +
        '<div class="line-amt">' + esc(usd(l.unitUsd * l.qty)) + '</div>' +
        '<div class="line-ctl"><button type="button" class="qty-btn" data-dec="' + esc(l.id) + '" aria-label="' + esc(t('demos.coffee.remove') + ' ' + name2(l)) + '">−</button><span class="num" aria-label="' + esc(t('demos.coffee.qty')) + '">' + l.qty + '</span><button type="button" class="qty-btn" data-inc="' + esc(l.id) + '" aria-label="' + esc(t('demos.coffee.add') + ' ' + name2(l)) + '">+</button></div></div>';
    }).join('');
    $('#coffee-totals').innerHTML =
      '<div><span class="t-l">' + esc(t('demos.coffee.subtotal')) + '</span><span class="t-v">' + esc(usd(T.subtotalUsd)) + '</span></div>' +
      '<div class="grand"><span class="t-l">' + esc(t('demos.coffee.total')) + '</span><span class="t-v">' + esc(usd(T.totalUsd)) + '</span></div>' +
      '<div><span class="t-l">' + esc(t('demos.coffee.totalKhr')) + '</span><span class="t-v">' + esc(khr(T.totalKhr)) + '</span></div>';
    $('#coffee-rounding').textContent = t('demos.coffee.rounding', { rate: String(T.rate).replace(/\B(?=(\d{3})+(?!\d))/g, ',') });
    var uIn = $('#tender-usd');
    var kIn = $('#tender-khr');
    if (doc.activeElement !== uIn) uIn.value = c.tenderUsd ? String(c.tenderUsd) : '';
    if (doc.activeElement !== kIn) kIn.value = c.tenderKhr ? String(c.tenderKhr) : '';
    var ch = $('#coffee-change');
    if (!cash || !c.cart.length) ch.textContent = '';
    else if (T.shortKhr > 0) { ch.textContent = t('demos.coffee.insufficient') + ': ' + khr(T.shortKhr); ch.style.color = 'var(--amber)'; }
    else { ch.textContent = t('demos.coffee.changeKhr') + ': ' + khr(T.changeKhr) + ' (' + usd(T.changeUsd) + ')'; ch.style.color = 'var(--emerald)'; }
    var rc = $('#coffee-receipt');
    var lr = c.lastReceipt;
    var rid = lr ? lr.id : null;
    var animate = rid && rid !== D.rid.coffee && !reduced();
    if (rid !== D.rid.coffee || !rc.firstChild || rc.__lang !== lang()) {
      rc.innerHTML = receiptHtml(lr, animate);
      rc.__lang = lang();
      D.rid.coffee = rid;
    }
    updateKhqr(S);
  }

  /* KHQR popup */
  function qrSvg(seed) {
    var N = 25;
    var h = 0;
    for (var k = 0; k < seed.length; k++) h = (h * 31 + seed.charCodeAt(k)) >>> 0;
    function rnd() { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }
    var grid = [];
    var i;
    var j;
    for (i = 0; i < N; i++) { grid.push([]); for (j = 0; j < N; j++) grid[i].push(rnd() > 0.52); }
    function finder(ox, oy) {
      for (var y = -1; y <= 7; y++) for (var x = -1; x <= 7; x++) {
        var yy = oy + y;
        var xx = ox + x;
        if (yy < 0 || xx < 0 || yy >= N || xx >= N) continue;
        var edge = x === 0 || x === 6 || y === 0 || y === 6;
        var core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        grid[yy][xx] = x >= 0 && x <= 6 && y >= 0 && y <= 6 && (edge || core);
      }
    }
    finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
    var d = '';
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) if (grid[i][j]) d += 'M' + j + ' ' + i + 'h1v1h-1z';
    return '<svg viewBox="-1 -1 ' + (N + 2) + ' ' + (N + 2) + '" shape-rendering="crispEdges" aria-hidden="true"><rect x="-1" y="-1" width="' + (N + 2) + '" height="' + (N + 2) + '" fill="#F4F6F8"/><path d="' + d + '" fill="#090A0C"/></svg>';
  }

  function updateKhqr(S) {
    var dlg = $('#khqr-dialog');
    if (!dlg) return;
    var c = S.coffee;
    var st = c.khqrStatus;
    if (st === 'idle') {
      if (dlg.open) dlg.close();
      D.prevKhqr = st;
      return;
    }
    var q = c.khqr || { ref: '-', amountUsd: 0, amountKhr: 0 };
    var qr = $('#khqr-qr');
    if (qr.__ref !== q.ref) {
      qr.innerHTML = qrSvg(q.ref);
      qr.__ref = q.ref;
    }
    var verified = st === 'verified';
    qr.classList.toggle('is-ok', verified);
    var ok = $('.qr-ok', qr);
    if (verified && !ok) qr.insertAdjacentHTML('beforeend', '<span class="qr-ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9"/></svg></span>');
    if (!verified && ok) ok.remove();
    $('#khqr-usd').textContent = usd(q.amountUsd);
    $('#khqr-khr').textContent = khr(q.amountKhr);
    $('#khqr-ref').textContent = q.ref;
    $('#khqr-state').textContent = verified ? t('khqr.verified') : t('khqr.waiting');
    $('#khqr-ring').classList.toggle('is-ok', verified);
    $('[data-khqr="verify"]').hidden = verified;
    $('[data-khqr="confirm"]').hidden = !verified;
    D.prevKhqr = st;
  }

  function openKhqr() {
    var dlg = $('#khqr-dialog');
    if (!dlg) return;
    updateKhqr(ENG.getState());
    if (!dlg.open && typeof dlg.showModal === 'function') dlg.showModal();
  }

  function coffeeComplete() {
    var r = ENG.completeCoffeeOrder();
    if (r.ok) {
      D.status.coffee = { key: 'demos.coffee.done', vars: { n: r.receipt.orderNo }, tone: 'ok' };
      var dlg = $('#khqr-dialog');
      if (dlg && dlg.open) dlg.close();
    } else if (r.reason === 'khqr-pending') {
      D.status.coffee = { key: 'demos.coffee.pending', tone: 'warn' };
      openKhqr();
    } else if (r.reason === 'insufficient') {
      D.status.coffee = { key: 'demos.coffee.insufficient', tone: 'bad' };
    } else if (r.reason === 'empty') {
      D.status.coffee = { key: 'demos.coffee.cartEmpty', tone: 'warn' };
    }
    renderStatuses();
  }

  function initCoffee() {
    var panel = $('#panel-coffee');
    if (!panel) return;
    panel.addEventListener('click', function (e) {
      var tgt = e.target.closest ? e.target : null;
      if (!tgt) return;
      var b;
      if ((b = tgt.closest('[data-add]'))) { ENG.addCoffeeItem(b.getAttribute('data-add')); D.status.coffee = null; renderStatuses(); }
      else if ((b = tgt.closest('[data-mod-group] [data-val]'))) {
        var g = b.closest('[data-mod-group]').getAttribute('data-mod-group');
        var o = {}; o[g] = b.getAttribute('data-val');
        ENG.setCoffeeDraft(o);
      } else if ((b = tgt.closest('[data-pay]'))) ENG.setPaymentMethod(b.getAttribute('data-pay'));
      else if ((b = tgt.closest('[data-inc]'))) {
        var id = b.getAttribute('data-inc');
        var line = ENG.getState().coffee.cart.filter(function (l) { return l.id === id; })[0];
        if (line) ENG.addCoffeeItem(line.itemId, { size: line.size, ice: line.ice, sugar: line.sugar, qty: 1 });
      } else if ((b = tgt.closest('[data-dec]'))) ENG.removeCoffeeItem(b.getAttribute('data-dec'), 1);
      else if (tgt.closest('[data-action="tender-exact"]')) {
        ENG.setCoffeeTenderExact();
      } else if (tgt.closest('[data-action="coffee-complete"]')) coffeeComplete();
    });
    function tender() {
      ENG.setCoffeeTender(parseFloat($('#tender-usd').value) || 0, parseInt($('#tender-khr').value, 10) || 0);
    }
    $('#tender-usd').addEventListener('input', tender);
    $('#tender-khr').addEventListener('input', tender);
    var dlg = $('#khqr-dialog');
    dlg.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-khqr]') : null;
      if (!b) { if (e.target === dlg) dlg.close(); return; }
      var a = b.getAttribute('data-khqr');
      if (a === 'verify') ENG.verifyKhqrPayment();
      else if (a === 'confirm') coffeeComplete();
      else if (a === 'cancel') { ENG.cancelKhqrPayment(); D.status.coffee = null; renderStatuses(); if (dlg.open) dlg.close(); }
      else if (a === 'close') dlg.close();
    });
  }

  /* ---------- retail ---------- */
  function renderRetailMenu(S) {
    var box = $('#retail-menu');
    if (!box) return;
    box.innerHTML = S.retail.skus.map(function (s) {
      var badge;
      if (s.stock <= 0) badge = '<span class="badge badge-bad">' + esc(t('demos.retail.stockOut')) + '</span>';
      else if (s.stock <= ENG.lowStockThreshold) badge = '<span class="badge badge-warn">' + esc(t('demos.retail.stockLow', { n: s.stock })) + '</span>';
      else badge = '<span class="badge">' + esc(t('demos.retail.stock', { n: s.stock })) + '</span>';
      return '<button type="button" class="tile" data-sku="' + esc(s.id) + '"' + (s.stock <= 0 ? ' disabled' : '') + '><span><span class="tile-name">' + esc(name2(s)) + '</span><br><span class="tile-alt">' + esc(nameAlt(s)) + '</span><br><span class="tile-alt num">' + esc(s.barcode) + '</span></span>' +
        '<span class="tile-foot"><span class="tile-price num">' + esc(usd(s.priceUsd)) + '</span>' + badge + '</span></button>';
    }).join('');
  }

  function renderRetail(S) {
    var panel = $('#panel-retail');
    if (!panel) return;
    var r = S.retail;
    var T = S.derived.retail;
    renderRetailMenu(S);
    var cart = $('#retail-cart');
    if (!r.cart.length) cart.innerHTML = '<p class="empty">' + esc(t('demos.retail.empty')) + '</p>';
    else cart.innerHTML = r.cart.map(function (l) {
      return '<div class="line"><div><div class="line-name">' + esc(name2(l)) + '</div><div class="line-mods">' + l.qty + ' × ' + esc(usd(l.unitUsd)) + '</div></div>' +
        '<div class="line-amt">' + esc(usd(l.unitUsd * l.qty)) + '</div>' +
        '<div class="line-ctl"><button type="button" class="btn btn-sm" data-void="' + esc(l.id) + '"><span aria-hidden="true">' + (r.pinVerified ? '' : '🔒 ').replace('🔒 ', '') + '</span>' + esc(t('demos.retail.voidLine')) + '</button></div></div>';
    }).join('');
    $$('[data-discount]', panel).forEach(function (b) { b.setAttribute('aria-pressed', Number(b.getAttribute('data-discount')) === r.discountPct ? 'true' : 'false'); });
    var pin = $('#pin-panel');
    var showPin = !!r.pendingAction;
    pin.hidden = !showPin;
    if (showPin && !D.pinShown) setTimeout(function () { var p = $('#pin-input'); if (p) p.focus(); }, 30);
    D.pinShown = showPin;
    $('#retail-totals').innerHTML =
      '<div><span class="t-l">' + esc(t('demos.retail.subtotal')) + '</span><span class="t-v">' + esc(usd(T.subtotalUsd)) + '</span></div>' +
      '<div><span class="t-l">' + esc(t('demos.retail.discountAmt')) + ' (' + T.discountPct + '%)</span><span class="t-v">-' + esc(usd(T.discountUsd)) + '</span></div>' +
      '<div class="grand"><span class="t-l">' + esc(t('demos.retail.total')) + '</span><span class="t-v">' + esc(usd(T.totalUsd)) + '</span></div>' +
      '<div><span class="t-l">' + esc(t('demos.coffee.totalKhr')) + '</span><span class="t-v">' + esc(khr(T.totalKhr)) + '</span></div>' +
      (r.pinVerified ? '<div><span class="t-l">' + esc(t('demos.retail.pinLabel')) + '</span><span class="t-v" style="color:var(--emerald)">' + esc(t('demos.retail.pinOk')) + '</span></div>' : '');
    var sw = $('[data-action="wifi-toggle"]', panel);
    sw.setAttribute('aria-pressed', r.offlineMode ? 'true' : 'false');
    var ws = $('#wifi-state');
    ws.textContent = r.offlineMode ? t('demos.retail.offline') : t('demos.retail.online');
    ws.className = 'badge ' + (r.offlineMode ? 'badge-warn' : 'badge-ok');
    var qn = r.offlineQueue.length;
    $('#queue-count').textContent = qn ? t('demos.retail.queue', { n: qn }) : t('demos.retail.queueEmpty');
    $('[data-action="retail-sync"]', panel).disabled = qn === 0;
    var rc = $('#retail-receipt');
    var lr = r.lastReceipt;
    var rid = lr ? lr.id + ':' + lr.status : null;
    var animate = lr && (!D.rid.retail || D.rid.retail.split(':')[0] !== lr.id) && !reduced();
    if (rid !== D.rid.retail || !rc.firstChild || rc.__lang !== lang()) {
      rc.innerHTML = receiptHtml(lr, animate);
      rc.__lang = lang();
      D.rid.retail = rid;
    }
  }

  function retailAdd(skuId) {
    var res = ENG.addRetailSku(skuId, 1);
    if (!res.ok) D.status.retail = { key: res.reason === 'out-of-stock' ? 'demos.retail.outOfStock' : 'demos.retail.outOfStock', tone: 'bad' };
    else D.status.retail = null;
    renderStatuses();
  }

  function initRetail() {
    var panel = $('#panel-retail');
    if (!panel) return;
    panel.addEventListener('click', function (e) {
      var tgt = e.target.closest ? e.target : null;
      if (!tgt) return;
      var b;
      if ((b = tgt.closest('[data-sku]'))) retailAdd(b.getAttribute('data-sku'));
      else if ((b = tgt.closest('[data-void]'))) {
        var res = ENG.removeRetailSku(b.getAttribute('data-void'));
        D.status.retail = res.reason === 'pin-required' ? { key: 'demos.retail.blocked', tone: 'warn' } : null;
        renderStatuses();
      } else if ((b = tgt.closest('[data-discount]'))) {
        var rd = ENG.requestDiscount(Number(b.getAttribute('data-discount')));
        D.status.retail = rd.reason === 'pin-required' ? { key: 'demos.retail.blocked', tone: 'warn' } : null;
        renderStatuses();
      } else if (tgt.closest('[data-action="pin-approve"]')) approvePin();
      else if (tgt.closest('[data-action="pin-cancel"]')) { ENG.cancelPendingAction(); D.status.retail = null; renderStatuses(); }
      else if (tgt.closest('[data-action="wifi-toggle"]')) {
        var w = ENG.toggleOfflineMode();
        D.status.retail = w.synced > 0 ? { key: 'demos.retail.synced', vars: { n: w.synced }, tone: 'ok' } : (w.offlineMode ? { key: 'demos.retail.offline', tone: 'warn' } : null);
        renderStatuses();
      } else if (tgt.closest('[data-action="retail-sync"]')) {
        var sy = ENG.syncOfflineQueue();
        D.status.retail = { key: 'demos.retail.synced', vars: { n: sy.count }, tone: 'ok' };
        renderStatuses();
      } else if (tgt.closest('[data-action="retail-complete"]')) {
        var c = ENG.completeRetailOrder();
        if (c.ok) D.status.retail = c.queued ? { key: 'demos.retail.queued', tone: 'warn' } : { key: 'demos.retail.done', vars: { n: c.receipt.orderNo }, tone: 'ok' };
        else D.status.retail = { key: 'demos.coffee.cartEmpty', tone: 'warn' };
        renderStatuses();
      }
    });
    function approvePin() {
      var inp = $('#pin-input');
      var res = ENG.verifyManagerPin(inp.value);
      if (res.ok) { D.status.retail = { key: 'demos.retail.pinOk', tone: 'ok' }; inp.value = ''; }
      else { D.status.retail = { key: 'demos.retail.pinWrong', tone: 'bad' }; inp.value = ''; inp.focus(); }
      renderStatuses();
    }
    $('#pin-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); approvePin(); } });
    $('#barcode-input').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var code = e.target.value.trim();
      var sku = ENG.getState().retail.skus.filter(function (s) { return s.barcode === code; })[0];
      if (sku) { retailAdd(sku.id); e.target.value = ''; }
      else { D.status.retail = { km: 'រកមិនឃើញបាកូដនេះ', en: 'Barcode not found', tone: 'bad' }; renderStatuses(); }
    });
  }

  /* ---------- loan ---------- */
  function renderLoan(S) {
    var panel = $('#panel-loan');
    if (!panel) return;
    var l = S.loan;
    var sched = ENG.getLoanSchedule();
    var pIn = $('#loan-principal');
    var tIn = $('#loan-term');
    var rIn = $('#loan-rate');
    if (doc.activeElement !== pIn) pIn.value = l.principalUsd;
    if (doc.activeElement !== tIn) tIn.value = l.termMonths;
    if (doc.activeElement !== rIn) rIn.value = l.monthlyRatePct;
    $('#loan-principal-out').textContent = usd(l.principalUsd) + ' · ' + khr(l.principalUsd * rate());
    $('#loan-term-out').textContent = t('demos.loan.months', { n: l.termMonths });
    $('#loan-rate-out').textContent = l.monthlyRatePct + '%';
    $$('[data-loan-method]', panel).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-loan-method') === l.method ? 'true' : 'false'); });
    $('#loan-summary').innerHTML =
      '<div><dt>' + esc(t('demos.loan.monthly')) + '</dt><dd>' + esc(usd(sched.monthlyPaymentUsd) + ' · ' + khr(sched.monthlyPaymentKhr)) + '</dd></div>' +
      '<div><dt>' + esc(t('demos.loan.totalInterest')) + '</dt><dd>' + esc(usd(sched.totalInterestUsd) + ' · ' + khr(sched.totalInterestKhr)) + '</dd></div>' +
      '<div><dt>' + esc(t('demos.loan.totalRepay')) + '</dt><dd style="color:var(--cyan)">' + esc(usd(sched.totalRepayUsd) + ' · ' + khr(sched.totalRepayKhr)) + '</dd></div>';
    $('#loan-table tbody').innerHTML = sched.rows.map(function (r) {
      return '<tr><td>' + r.month + '</td><td class="r">' + esc(usd(r.paymentUsd)) + '</td><td class="r">' + esc(khr(r.paymentKhr)) + '</td><td class="r">' + esc(usd(r.principalUsd)) + '</td><td class="r">' + esc(usd(r.interestUsd)) + '</td><td class="r">' + esc(usd(r.balanceUsd)) + '</td></tr>';
    }).join('');
    var cnt = $('#loan-counts');
    cnt.textContent = t('demos.loan.onTime') + ' ' + l.onTimeCount + ' · ' + t('demos.loan.overdue') + ' ' + l.overdueCount;
    cnt.className = 'badge ' + (l.day1Simulated ? 'badge-bad' : 'badge-ok');
    var box = $('#loan-alert');
    var p = l.overdueAlertPreview;
    if (!p) box.innerHTML = '<p class="muted text-sm">' + esc(t('demos.loan.alertEmpty')) + '</p>';
    else {
      var main = lang() === 'km' ? p.textKm : p.textEn;
      var alt = lang() === 'km' ? p.textEn : p.textKm;
      box.innerHTML = '<p class="badge badge-ok mb-2">' + esc(t('demos.loan.alertSent')) + ' · ' + esc(p.ticket) + '</p><div class="bubble">' + esc(main) + '</div><div class="bubble bubble-alt">' + esc(alt) + '</div>';
    }
  }

  function initLoan() {
    var panel = $('#panel-loan');
    if (!panel) return;
    function push() {
      ENG.updateLoanParams({
        principalUsd: Number($('#loan-principal').value),
        termMonths: Number($('#loan-term').value),
        monthlyRatePct: Number($('#loan-rate').value)
      });
    }
    ['#loan-principal', '#loan-term', '#loan-rate'].forEach(function (s) { $(s).addEventListener('input', push); });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-loan-method]') : null;
      if (b) ENG.updateLoanParams({ method: b.getAttribute('data-loan-method') });
      else if (e.target.closest('[data-action="loan-overdue"]')) ENG.simulateDay1Overdue();
    });
  }

  /* ---------- ledger ---------- */
  function renderLedger(S) {
    var dl = $('#ledger-list');
    if (!dl) return;
    var A = ENG.getChartAData();
    var B = ENG.getChartBData();
    var C = ENG.getChartCData();
    function row(label, val) { return '<div><dt>' + esc(label) + '</dt><dd>' + esc(val) + '</dd></div>'; }
    var cr = S.coffee.lastReceipt;
    var rr = S.retail.lastReceipt;
    dl.innerHTML =
      row(t('charts.a.title'), usd(A.totalUsd) + ' · ' + khr(A.totalKhr)) +
      row(L('ការលក់ក្នុងវេននេះ', 'Sales this session'), t('charts.a.orders', { n: A.liveOrders }) + ' · ' + usd(A.liveUsd)) +
      row(L('បង្កាន់ដៃកាហ្វេចុងក្រោយ', 'Last coffee receipt'), cr ? cr.id + ' · ' + cr.timeLabel : '-') +
      row(L('បង្កាន់ដៃម៉ាតចុងក្រោយ', 'Last mart receipt'), rr ? rr.id + ' · ' + rr.timeLabel + (rr.status === 'queued' ? ' · ' + L('ក្នុងជួរ', 'queued') : '') : '-') +
      row(L('ជួរ Offline', 'Offline queue'), String(S.retail.offlineQueue.length)) +
      row(L('ការព្យាយាមត្រូវទប់ស្កាត់', 'Attempts blocked'), String(B.blocked.total)) +
      row(L('ការអនុម័តដោយ PIN', 'PIN approvals'), String(B.blocked.approvals)) +
      row(t('charts.c.overdue'), String(C.loan.overdue)) +
      row(t('charts.c.lowStock'), String(C.stock.lowCount));
    var low = $('#ledger-low');
    low.innerHTML = C.stock.lowItems.length ? C.stock.lowItems.map(function (it) {
      return '<li class="badge badge-warn">' + esc(name2(it)) + ' · ' + it.stock + '</li>';
    }).join('') : '<li class="muted text-sm">' + esc(t('charts.noData')) + '</li>';
  }

  /* ---------- registers (tabs + 1-4 keys) ---------- */
  var REGS = ['coffee', 'retail', 'loan', 'ledger'];
  function initRegisters() {
    var tabs = $$('[data-reg-tab]');
    if (!tabs.length) return;
    function select(id, focus) {
      tabs.forEach(function (tb) {
        var on = tb.getAttribute('data-reg-tab') === id;
        tb.setAttribute('aria-selected', on ? 'true' : 'false');
        tb.tabIndex = on ? 0 : -1;
        if (on && focus) tb.focus();
      });
      $$('[data-reg-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-reg-panel') !== id; });
      try { sessionStorage.setItem('bayon22_reg', id); } catch (e) { /* ignore */ }
      renderDemos();
    }
    tabs.forEach(function (tb, i) {
      tb.addEventListener('click', function () { select(tb.getAttribute('data-reg-tab'), false); });
      tb.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        if (n == null) return;
        e.preventDefault();
        select(REGS[n], true);
      });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (!/^[1-4]$/.test(e.key)) return;
      var el = e.target;
      var tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      if ($('dialog[open]') || ($('#drawer') && !$('#drawer').hidden)) return;
      e.preventDefault();
      select(REGS[Number(e.key) - 1], true);
    });
    var saved = null;
    try { saved = sessionStorage.getItem('bayon22_reg'); } catch (e) { /* ignore */ }
    if (saved && REGS.indexOf(saved) > 0) select(saved, false);
  }

  function renderDemos() {
    if (PAGE !== 'demos.html' || !ENG) return;
    var S = ENG.getState();
    renderCoffeeMenu(S);
    renderCoffee(S);
    renderRetail(S);
    renderLoan(S);
    renderLedger(S);
    renderStatuses();
  }

  function initDemos() {
    if (PAGE !== 'demos.html' || !ENG) return;
    initRegisters();
    initCoffee();
    initRetail();
    initLoan();
    initPrint();
    var reset = $('[data-action="reset-demo"]');
    if (reset) reset.addEventListener('click', function () {
      ENG.resetDemoState();
      D.status.coffee = null; D.status.retail = null; D.rid.coffee = null; D.rid.retail = null;
      setStatus($('#demo-note'), t('demos.resetDone'), 'ok');
      renderDemos();
    });
    renderDemos();
  }

  /* ------------------------------------------------------------------ solutions */

  var FEFO = { lots: null, log: [], blocked: 0, last: null };
  function fefoInit() {
    function iso(days) {
      var d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() + days);
      return d;
    }
    FEFO.lots = [
      { id: 'LOT-A12', days: -9, qty: 6 },
      { id: 'LOT-B07', days: 12, qty: 8 },
      { id: 'LOT-C03', days: 95, qty: 24 },
      { id: 'LOT-D01', days: 240, qty: 40 }
    ].map(function (x) { x.date = iso(x.days); x.start = x.qty; return x; });
    FEFO.log = [];
    FEFO.blocked = 0;
    FEFO.last = null;
  }
  function fefoDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function fefoValid() { return FEFO.lots.filter(function (x) { return x.days >= 0 && x.qty > 0; }); }
  function fefoLog(msgKm, msgEn) {
    var d = new Date();
    FEFO.log.unshift({ time: pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()), km: msgKm, en: msgEn });
    FEFO.log = FEFO.log.slice(0, 6);
  }
  function renderFefo() {
    var tb = $('#fefo-table tbody');
    if (!tb) return;
    var next = fefoValid()[0];
    tb.innerHTML = FEFO.lots.map(function (x) {
      var st;
      if (x.days < 0) st = '<span class="badge badge-bad">' + esc(L('ផុតកំណត់ · ចាក់សោ', 'Expired · locked')) + '</span>';
      else if (x.qty === 0) st = '<span class="badge">' + esc(L('អស់', 'Empty')) + '</span>';
      else if (next && next.id === x.id) st = '<span class="badge badge-ok">' + esc(L('ជ្រើសបន្ទាប់', 'Pick next')) + '</span>' + (x.days <= 30 ? ' <span class="badge badge-warn">' + esc(L('ផុតក្នុង ' + x.days + ' ថ្ងៃ', 'Expires in ' + x.days + ' days')) + '</span>' : '');
      else st = '<span class="badge">' + esc(L('រង់ចាំ', 'On hold')) + '</span>';
      var hit = FEFO.last === x.id ? ' class="is-hit"' : (x.days < 0 ? ' class="is-bad"' : '');
      return '<tr' + hit + '><td>' + x.id + '</td><td>' + fefoDate(x.date) + '</td><td class="r">' + x.qty + '</td><td style="font-family:inherit;white-space:normal">' + st + '</td></tr>';
    }).join('');
    var validUnits = fefoValid().reduce(function (n, x) { return n + x.qty; }, 0);
    $('#fefo-total').textContent = L('ស្តុកប្រើបាន ', 'Usable units ') + validUnits + ' · ' + L('ទប់ស្កាត់ ', 'blocked ') + FEFO.blocked;
    $('#fefo-log').innerHTML = FEFO.log.map(function (e) { return '<li><span>' + e.time + '</span><span>' + esc(L(e.km, e.en)) + '</span></li>'; }).join('');
  }
  function fefoAct(kind) {
    var res = $('#fefo-result');
    var valid = fefoValid();
    FEFO.last = null;
    if (kind === 'reset') { fefoInit(); setStatus(res, '', null); res.removeAttribute('data-tone'); renderFefo(); return; }
    if (kind === 'auto') {
      var lot = valid[0];
      if (!lot) { setStatus(res, L('គ្មានស្តុកប្រើបានទេ សូមបញ្ជាទិញបន្ថែម។', 'No usable stock left. Reorder now.'), 'bad'); }
      else {
        lot.qty -= 1;
        FEFO.last = lot.id;
        var km = 'បានយក 1 ប្រអប់ពី ' + lot.id + ' (ផុតក្នុង ' + lot.days + ' ថ្ងៃ)';
        var en = 'Picked 1 strip from ' + lot.id + ' (expires in ' + lot.days + ' days)';
        setStatus(res, L(km, en), 'ok');
        fefoLog(km, en);
      }
    } else if (kind === 'later') {
      var first = valid[0];
      var later = valid[1];
      if (first && later) {
        FEFO.blocked += 1;
        FEFO.last = first.id;
        var km2 = 'ទប់ស្កាត់៖ ' + first.id + ' ផុតកំណត់មុន ' + later.id + '។ បានកត់ត្រាការព្យាយាម។';
        var en2 = 'Blocked: ' + first.id + ' expires before ' + later.id + '. Attempt logged.';
        setStatus(res, L(km2, en2), 'bad');
        fefoLog(km2, en2);
      } else setStatus(res, L('មានឡូតតែមួយដែលប្រើបាន ដូច្នេះអនុញ្ញាត។', 'Only one usable lot is left, so the pick is allowed.'), 'warn');
    } else if (kind === 'expired') {
      var ex = FEFO.lots.filter(function (x) { return x.days < 0; })[0];
      FEFO.blocked += 1;
      FEFO.last = ex ? ex.id : null;
      var km3 = 'ទប់ស្កាត់៖ ' + (ex ? ex.id : '') + ' ហួសកាលកំណត់ហើយ ត្រូវចាក់សោ។';
      var en3 = 'Blocked: ' + (ex ? ex.id : '') + ' is past its date and locked.';
      setStatus(res, L(km3, en3), 'bad');
      fefoLog(km3, en3);
    }
    renderFefo();
  }

  var SOL = { transfer: 0, peeks: 0, lastCount: null };
  var EXPECTED_CASH = 1284.5;

  function initSolutions() {
    if (PAGE !== 'solutions.html' || !ENG) return;
    fefoInit();
    renderFefo();
    doc.addEventListener('click', function (e) {
      var tgt = e.target.closest ? e.target : null;
      if (!tgt) return;
      var b;
      if ((b = tgt.closest('[data-fefo]'))) fefoAct(b.getAttribute('data-fefo'));
      else if ((b = tgt.closest('[data-rule]'))) ruleTest(b.getAttribute('data-rule'));
      else if ((b = tgt.closest('[data-close]'))) closeTest(b.getAttribute('data-close'));
      else if (tgt.closest('[data-action="reset-demo"]')) {
        ENG.resetDemoState();
        $$('[data-result]').forEach(function (r) { r.textContent = ''; r.removeAttribute('data-tone'); });
      }
    });
    doc.addEventListener('bayon:langchange', renderFefo);
  }

  function ruleTest(kind) {
    var res = $('[data-result="' + kind + '"]');
    if (!res) return;
    res.style.whiteSpace = '';
    if (kind === 'discount') {
      var S = ENG.getState();
      if (!S.retail.cart.length) ENG.addRetailSku('mineral-water-case', 1);
      var r = ENG.requestDiscount(15);
      if (r.reason === 'pin-required') { ENG.cancelPendingAction(); setStatus(res, t('solutions.discount.blocked'), 'bad'); res.setAttribute('data-tone', 'bad'); }
      else { setStatus(res, L('បញ្ចុះតម្លៃត្រូវបានអនុម័តដោយ PIN មុននេះ។', 'The discount went through because the PIN was already approved.'), 'ok'); res.setAttribute('data-tone', 'ok'); }
    } else if (kind === 'overdue') {
      var o = ENG.simulateDay1Overdue();
      var p = o.preview;
      res.style.whiteSpace = 'pre-line';
      res.textContent = t('solutions.overdue.sent') + '\n\n' + (lang() === 'km' ? p.textKm : p.textEn);
      res.setAttribute('data-tone', 'ok');
    } else if (kind === 'transfer') {
      SOL.transfer += 1;
      res.textContent = t('solutions.transfer.done') + (SOL.transfer > 1 ? ' ×' + SOL.transfer : '');
      res.setAttribute('data-tone', 'ok');
    }
  }

  function closeTest(kind) {
    var res = $('#close-result');
    if (kind === 'peek') {
      SOL.peeks += 1;
      setStatus(res, L('ទប់ស្កាត់៖ ចំនួនប្រព័ន្ធត្រូវលាក់ រហូតដល់អ្នករាប់លុយរួច។ ការព្យាយាមលើកទី ' + SOL.peeks + ' ត្រូវបានកត់ត្រា។', 'Blocked: the system total stays hidden until you count. Attempt #' + SOL.peeks + ' logged.'), 'bad');
      res.setAttribute('data-tone', 'bad');
      return;
    }
    var v = parseFloat($('#count-input').value);
    if (!isFinite(v) || v < 0) {
      setStatus(res, L('សូមបញ្ចូលចំនួនលុយដែលរាប់បានជាមុន។', 'Enter the counted cash first.'), 'warn');
      res.setAttribute('data-tone', 'warn');
      return;
    }
    SOL.lastCount = v;
    var gap = Math.round((v - EXPECTED_CASH) * 100) / 100;
    var abs = Math.abs(gap);
    var tone = abs <= 0.5 ? 'ok' : abs <= 5 ? 'warn' : 'bad';
    var sign = gap > 0 ? '+' : gap < 0 ? '-' : '';
    var verdictKm = tone === 'ok' ? 'ត្រឹមត្រូវ' : tone === 'warn' ? 'បានកត់ត្រា ត្រូវការកំណត់ហេតុពន្យល់' : 'ចាក់សោ រង់ចាំអ្នកគ្រប់គ្រងពិនិត្យ';
    var verdictEn = tone === 'ok' ? 'Balanced' : tone === 'warn' ? 'Logged, a note is required' : 'Locked, waiting for manager review';
    var msgKm = 'ប្រព័ន្ធរំពឹង ' + usd(EXPECTED_CASH) + ' · រាប់បាន ' + usd(v) + ' · ភាពខុសគ្នា ' + sign + usd(abs) + ' (' + sign + khr(abs * rate()) + ') · ' + verdictKm;
    var msgEn = 'System expected ' + usd(EXPECTED_CASH) + ' · counted ' + usd(v) + ' · gap ' + sign + usd(abs) + ' (' + sign + khr(abs * rate()) + ') · ' + verdictEn;
    setStatus(res, L(msgKm, msgEn), tone);
    res.setAttribute('data-tone', tone);
    res.setAttribute('data-km', msgKm);
    res.setAttribute('data-en', msgEn);
  }

  /* ------------------------------------------------------------------ rollout drill */

  var DRILL = { log: [], n: 0 };
  function drillLog(km, en) {
    var d = new Date();
    DRILL.log.unshift({ time: pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()), km: km, en: en });
    DRILL.log = DRILL.log.slice(0, 10);
  }
  function renderDrill() {
    var q = $('#drill-queue');
    if (!q || !ENG) return;
    var S = ENG.getState();
    var n = S.retail.offlineQueue.length;
    q.textContent = String(n);
    q.classList.toggle('is-zero', n === 0);
    var st = $('#drill-state');
    st.textContent = S.retail.offlineMode ? t('demos.retail.offline') : t('demos.retail.online');
    st.className = 'badge ' + (S.retail.offlineMode ? 'badge-warn' : 'badge-ok');
    $('#drill-log').innerHTML = DRILL.log.length ? DRILL.log.map(function (e) { return '<li><span>' + e.time + '</span><span>' + esc(L(e.km, e.en)) + '</span></li>'; }).join('') : '<li><span>--:--:--</span><span>' + esc(L('មិនទាន់ចាប់ផ្តើម', 'Not started')) + '</span></li>';
  }
  function initDrill() {
    if (PAGE !== 'rollout.html' || !ENG) return;
    var status = $('#drill-status');
    var skus = ['electrolyte-ors-pack', 'mineral-water-case', 'angkor-pure-milk-1l'];
    doc.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-drill]') : null;
      if (!b) return;
      var k = b.getAttribute('data-drill');
      if (k === 'drop') {
        ENG.setOfflineMode(true);
        drillLog('Wi-Fi ដាច់ ម៉ាស៊ីនបញ្ជរបន្តលក់', 'Wi-Fi dropped, the counter keeps selling');
        setStatus(status, L('Wi-Fi ដាច់ ការលក់បន្ទាប់នឹងចូលជួរ។', 'Wi-Fi is down. The next sales go into the queue.'), 'warn');
      } else if (k === 'sell') {
        var done = false;
        for (var i = 0; i < skus.length && !done; i++) {
          var a = ENG.addRetailSku(skus[(DRILL.n + i) % skus.length], 1);
          if (a.ok) done = true;
        }
        DRILL.n += 1;
        if (!done) { setStatus(status, t('demos.retail.outOfStock'), 'bad'); }
        else {
          var c = ENG.completeRetailOrder();
          if (c.ok) {
            var r = c.receipt;
            drillLog('លក់ ' + r.id + ' ' + usd(r.totalUsd) + (c.queued ? ' ចូលជួរ' : ' បានផ្ញើភ្លាម'), 'Sale ' + r.id + ' ' + usd(r.totalUsd) + (c.queued ? ' queued' : ' uploaded at once'));
            setStatus(status, c.queued ? t('demos.retail.queued') : L('អ៊ីនធឺណិតនៅដំណើរការ បង្កាន់ដៃបានផ្ញើភ្លាម។', 'The line is up, so the receipt uploaded at once.'), c.queued ? 'warn' : 'ok');
          }
        }
      } else if (k === 'sync') {
        var s = ENG.syncOfflineQueue();
        drillLog('ភ្ជាប់វិញ ផ្ញើ ' + s.count + ' បង្កាន់ដៃ (' + usd(s.usd) + ')', 'Reconnected, uploaded ' + s.count + ' receipts (' + usd(s.usd) + ')');
        setStatus(status, t('demos.retail.synced', { n: s.count }), 'ok');
      }
      renderDrill();
    });
  }

  /* ------------------------------------------------------------------ contact */

  function initContact() {
    var form = $('#consult-form');
    if (!form) return;
    var name = $('#f-name');
    var phone = $('#f-phone');
    var biz = $('#f-biz');
    var need = $('#f-need');
    var status = $('#form-status');
    var tg = $('#tg-link');
    var prev = $('#msg-preview');
    var base = CFG.telegramUrl || 'https://t.me/BayonSolution';
    function message() {
      return t('contact.form.msgTemplate', {
        name: name.value.trim() || '…',
        business: t('contact.chip.' + biz.value),
        phone: phone.value.trim() || '…',
        need: need.value.trim() || L('សូមទាក់ទងមកខ្ញុំវិញ', 'Please get in touch')
      });
    }
    function refresh() {
      var msg = message();
      prev.textContent = msg;
      tg.href = base + '?text=' + encodeURIComponent(msg);
      $$('[data-chip]', form).forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-chip') === biz.value ? 'true' : 'false'); });
    }
    [name, phone, need].forEach(function (el) { el.addEventListener('input', refresh); });
    biz.addEventListener('change', refresh);
    form.addEventListener('click', function (e) {
      var c = e.target.closest ? e.target.closest('[data-chip]') : null;
      if (!c) return;
      biz.value = c.getAttribute('data-chip');
      refresh();
    });
    doc.addEventListener('bayon:langchange', refresh);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!name.value.trim() || !phone.value.trim()) {
        setStatus(status, t('contact.form.required'), 'bad');
        (name.value.trim() ? phone : name).focus();
        return;
      }
      setStatus(status, '', null);
      refresh();
      window.open(tg.href, '_blank', 'noopener');
    });
    refresh();
  }

  /* ------------------------------------------------------------------ boot */

  function renderAll() {
    renderCharts();
    renderDemos();
    renderDrill();
  }

  function boot() {
    applyLocal();
    initClock();
    initRail();
    initDrawer();
    initSpy();
    initReveal();
    initSpotlight();
    initDemos();
    initSolutions();
    initDrill();
    initContact();
    renderAll();
    initChartResize();

    if (ENG) ENG.subscribe(function () { renderCharts(); renderDemos(); renderDrill(); });
    window.addEventListener('bayon:langchange', function () {
      applyLocal();
      renderAll();
      if (PAGE === 'solutions.html') renderFefo();
      spyUpdate(true);
    });
    window.addEventListener('storage', function (e) {
      if (e.key === (ENG && ENG.storageKey)) renderAll();
    });
    window.addEventListener('load', function () { spyUpdate(true); renderCharts(); });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
